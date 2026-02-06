# 1. PROJECT NAME: Geo Data Dashboard

# 2. DESCRIPTION: A React-based Geo Data Dashboard that displays project information in a paginated 
                  data table and an interactive map. The application allows users to select projects
                  from either view, with real-time synchronization between the table and map which 
                  in table and map both can be highlighted at the same time.

# 3. OBJECTIVE: The objective of this assignment is to build a React-based Geo Data Dashboard that
                consumes mock API data and visualizes it in both tabular and spatial formats.

                The application demonstrates:
                    - Displaying project-related data in a structured data table.
                    - Visualizing geographic locations using an interactive map.
                    - Managing application state using React hooks.
                    - Designing the solution with scalability in mind, even though a smaller sample
                      dataset is used.

# 4. TECH STACK SELECTION: 
                    - React (Vite)  
                      Used to build a fast, modern single-page application with minimal setup and 
                      quick development feedback.                    
                    - JavaScript (ES6+)  
                      For writing clean and readable functional components using modern syntax.
                    - React Hooks  
                      Used React Hooks such as 'useState', 'useEffect', and 'useMemo' are used for 
                      local state management, side effects, and performance optimization.
                    - React Leaflet  
                      Used to integrate an interactive map and plot geographic markers based on 
                      latitude and longitude data.
                    - Tailwind CSS  
                      Used for rapid UI styling with utility-first classes and minimal custom CSS.
                    - Mock API (Local JSON)  
                      Project data is fetched from a local JSON file to simulate an API response, 
                      allowing focus on frontend logic without a backend dependency.

# 5. FOLDER STRUCTURE: 
        The project follows a clean and modular folder structure to separate UI components, 
        data logic, and services.
        I got the project folder structure by running commands on Terminal ion VS code.
        Run: tree src 
        !Tree was not there so I installed it by running this command: npx tree-cli src

                src/
                ├── components/ 
                │   ├── DataTable/
                │   │   └── DataTable.jsx
                │   ├── MapView/
                │   │   └── MapView.jsx
                ├── hooks/
                │   └── useProjects.js
                ├── services/
                │   └── api.js
                ├── App.jsx
                └── main.jsx

# 6. DATA SOURCE: This application uses a mock API simulated through a local JSON file which is stored
                  in a public folder named 'projects.json'.
                  The data includes project name, latitude, longitude, status, and last updated date.
                  Pagination is implemented on the client side to simulate real-world API behavior.

# 7. DATA TABLE FEATURES: - It displays project data in a paginated table using pagination logic.
                          - Columns in the DataTable.js include Project Name, Latitude, Longitude, 
                            Status, and Last Updated.
                          - I have implemented logic for filtering, sorting and finding for 
                            client-side for better usability.
                          - Selecting a row highlights the corresponding map marker.

# 8. MAP INTEGRATION: - Implemented using React Leaflet.
                      - Markers are plotted based on latitude and longitude values from the data 
                        table.
                      - Used Popups in markers to display the project name and status.
                      - Selected project markers are visually highlighted.
                      - In map view, if we select any marker that marker zooms-in by 50% and pop-up
                        appears to display the project name, and it's status.

# 9. STATE MANAGEMENT: - I used useState to manage local UI states such as pagination, filtering, 
                       sorting, and selection.
                       - I used useEffect to synchronize pagination when a project is selected from 
                         the map. This ensures that the corresponding table row becomes visible, 
                         maintaining consistent map–table interaction.
                       - I used useMemo to memoize filtered, sorted, and paginated datasets. This 
                         avoids unnecessary recalculations on re-render and ensures the table 
                         performs efficiently with large datasets.

# 10. EVALUATION CRITERIA:  - Component Decomposition
                              The application is broken into small, focused components to improve maintainability and readability.
                            - Code Readability
                              The code follows clean React patterns with descriptive naming and inline comments.
                          
Since this assignment uses a mock API and static JSON, client-side operations are appropriate and 
simpler to implement.

# 11. TIME SPENT: Approximate time spent on the assignment: 14 hours

                Breakdown:

                Requirement analysis & planning: 2.5 hours

                Project setup & folder structure: 0.5 hours

                Data table implementation (pagination, sorting, filtering): 3.5 hours

                Map integration & table–map synchronization: 4 hours

                Performance optimizations & cleanup: 2 hours

                Documentation, screenshots & final review: 1.5 hours
                            


                  