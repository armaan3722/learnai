import json
import sqlite3
from typing import Any

from backend.database.database_connector import DatabaseConnector

TABLE_NAMES = {
    "text": "texts",
    "image": "images"
}
"""Dict with table names, key is type named in slides and value is actual table
name."""


def get_all_slide_data(lesson_id: int) -> dict[str, Any] | bool:
    """Get all data about all slides and the elements on them.

    Takes a lesson id, and finds all slides with that lesson id.  Then, finds
    all components required by those slides and makes a list of all ids.
    Finally, retrieves all of those ids, and puts all data from their tables
    into a single dict to return.

    Args:
        lesson_id: The lesson id to get all data for.

    Returns:
        dict: A dict with all data for a lesson id, or a blank dict if there is
            no data.
        bool: False if an error occurred while getting all data.
    """
    try:
        with DatabaseConnector() as db:
            # Get all slides with this lesson ID
            query = "SELECT * FROM slides WHERE lesson_id = ?"
            slides = db.query(query, (lesson_id,))

            # Get the IDs of all components required
            component_ids = {}

            for slide in slides:
                # Get JSON data from data column
                data = json.loads(slide["data"])

                # Iterate through components
                for component in data.values():
                    table_name = TABLE_NAMES[component["type"]]

                    if table_name not in component_ids:
                        component_ids[table_name] = []

                    # Append to list of IDs
                    component_ids[table_name].append(component["id"])

            # Dict for actual component data
            component_data = {}

            # Get a dict with all component data
            for table_name, ids in component_ids.items():
                if not ids:
                    continue

                # Create blank entry for type
                component_data[table_name] = {}

                # Query required table
                parameter_spaces = ",".join(["?"] * len(ids))
                query = f"SELECT * FROM {table_name} WHERE id IN ({parameter_spaces})"
                rows = db.query(query, ids)

                # Loop through rows in data
                for row in rows:
                    row_dict = dict(row)
                    component_data[table_name][row["id"]] = row_dict

            component_data["slides"] = slides

            # Return all data
            return component_data

    except sqlite3.Error:
        return False


if __name__ == "__main__":
    user_lesson_id = int(input("Enter lesson id: "))
    data = get_all_slide_data(user_lesson_id)
    print(data)
