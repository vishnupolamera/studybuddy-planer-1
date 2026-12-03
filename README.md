1. Project Description
StudyBuddy Planner is a simple web application that helps students manage their daily study tasks. Students can add tasks, select subjects, set due dates, and track their study progress.

The application uses Supabase to store task details in a database.
2. Features
- Add new study tasks.
- Select different subjects.
- Set task due dates.
- View all study tasks.
- Mark tasks as completed.
- Delete tasks.
- View pending and completed tasks.
- Track overall study progress.
- Store data in Supabase.
3. Technologies Used
- HTML – Creates the webpage structure.
- CSS – Designs and styles the application.
- JavaScript – Handles application functionality.
- Supabase – Stores and manages study task data.
4. Project Structure
StudyBuddy-Planner/
│
├── index.html
├── style.css
├── script.js
├── SUPABASE_SETUP.txt
└── README.md

5. Installation Steps
6. Download the project ZIP file.
7. Extract the ZIP file.
8. Open the folder in Visual Studio Code.
9. Install the Live Server extension.
10. Open the index.html file.
11. Right-click and select Open with Live Server.
12. Supabase Database Setup
13. Open Supabase.
14. Create a new project.
15. Open SQL Editor.
16. Copy the SQL code from SUPABASE_SETUP.txt.
17. Execute the SQL query.
18. Open script.js.
19. Add your Supabase Project URL and public API key.
Example:
const SUPABASE_URL = "YOUR_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_PUBLIC_KEY";

Note: Never use your Supabase service role or secret key in frontend JavaScript.
7. Database Table
Table Name: study_tasks
Column Name	Description
id	Unique task ID
title	Task name
subject	Subject name
due_date	Task due date
done	Task completion status
created_at	Task creation date


8. Working Process
9. Student opens the StudyBuddy Planner.
10. Student enters a task name.
11. Student selects a subject.
12. Student selects a due date.
13. Student clicks Add Task.
14. Task details are saved in Supabase.
15. Student can mark tasks as completed or delete them.
16. Dashboard displays study progress.
17. Advantages
- Easy to use.
- Saves study tasks.
- Helps manage time.
- Tracks completed tasks.
- Reduces the chance of forgetting assignments.
- Provides a simple way to organize studies.
10. Conclusion
StudyBuddy Planner is a useful student task management application. It helps students organize their studies, manage deadlines, and monitor their progress using a simple web interface and Supabase database.
Project Name: StudyBuddy Planner
Project Type: Web Technology Project
Frontend: HTML, CSS, JavaScript
Backend / Database: Supabase
