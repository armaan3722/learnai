import sqlite3
from pathlib import Path
from typing import Any

CURRENT_FILE_PATH = Path(__file__).parent
DB_PATH = CURRENT_FILE_PATH.parent.parent.parent / "data" / "database.sqlite"


class DatabaseConnector:
    def __init__(self) -> None:
        """Create an object to interface with the SQLite database.

        Creates an object that is able to interact with the SQLite database.
        It has methods to start a connection, run a query with or without
        parameters, or close the connection.

        On object creation, a connection to the database is established.  If an
        error occurs during this process, the object will be created without
        raising anything, but the object will be marked as unconnected, any
        query will raise an exception.  This object has a method,
        get_connection_status, which will return the connection status as a
        boolean.

        This class can also be used inside a with statement, and all connection
        starting and ending is handled.
        """
        self._conn = None
        self._cursor = None
        self._connected = False

        try:
            self.start_connection()
        except sqlite3.Error:
            self._connected = False

    def start_connection(self) -> bool:
        """Starts a connection with the SQLite database.

        Note: This function runs automatically on creation of an object.

        Returns:
            bool: True if the connection was successful.

        Raises:
            sqlite3.Error: When an error occurs while starting the connection.
        """
        try:
            # Create a connection and a cursor
            self._conn = sqlite3.connect(DB_PATH)
            self._conn.row_factory = sqlite3.Row
            self._cursor = self._conn.cursor()
        except sqlite3.Error as e:
            # Raise an error if a sqlite error occurred
            self._connected = False
            raise sqlite3.Error(f"An error occurred while starting the connection: {e}")

        self._connected = True
        return True

    def get_connection_status(self) -> bool:
        """Return the status of whether a connection exists, as a bool."""
        return self._connected

    def query(self, query: str, parameters: tuple | list[Any] | None = None) -> list:
        """Runs a query with the SQLite database.

        The query can optionally have parameters, or just be a query on its
        own.

        Args:
            query: The SQL query to run.
            parameters: The tuple with parameters to use for a parameterized
                query.

        Returns:
            list: The result of the query from the database, a list of rows.

        Raises:
            sqlite3.Error: When an error occurs while querying the database, or
                if the connection is not active.
        """
        # Check for no cursor
        if self._cursor is None:
            raise sqlite3.Error("The cursor is missing.")

        # Check if there is an active connection
        if self.get_connection_status():
            try:
                # Run parameterized or regular queries
                if parameters is not None:
                    self._cursor.execute(query, parameters)
                    return self._cursor.fetchall()
                else:
                    self._cursor.execute(query)
                    return self._cursor.fetchall()
            except sqlite3.Error as e:
                raise sqlite3.Error(
                    f"An error occurred while querying the database: {e}"
                )
        else:
            # Connection isn't active
            raise sqlite3.Error("The connection is not active.")

    def close_connection(self):
        """Closes the connection to a database.

        Raises:
            sqlite3.Error: When there is no connection object.
        """
        # Check for connection existing
        if self._conn is None:
            raise sqlite3.Error("There is no connection object.")

        if self._connected:
            self._conn.close()
            self._connected = False

    def __enter__(self):
        """The enter statement to use in a with statement."""
        if not self._connected:
            self.start_connection()
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        """Closes the connection after exit in a with statement."""
        self.close_connection()

        # Make sure any errors in the with block are still raised
        return False


if __name__ == "__main__":
    print(f"Current file path: {CURRENT_FILE_PATH}")
    print(f"DB path: {DB_PATH}\n")

    try:
        with DatabaseConnector() as db:
            db.query("SELECT * FROM slides")
    except sqlite3.Error:
        print("There was an sqlite error")
