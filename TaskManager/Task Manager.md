A software to assign, track and manage active tasks

## Planning
### Database Structure
Tables:
- Users
- Project
- Tasks

```sql

CREATE DATABASE devtrack;

USE devtrack;

-- USERS
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,

    role ENUM('admin', 'user')
        NOT NULL DEFAULT 'user',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PROJECTS
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    title VARCHAR(150) NOT NULL,
    description TEXT,

    status ENUM('active', 'completed', 'archived')
        DEFAULT 'active',

    deadline DATE NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- TASKS
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,

    project_id INT NOT NULL,

    assigned_by INT NOT NULL,
    assigned_to INT NOT NULL,

    title VARCHAR(150) NOT NULL,
    description TEXT,

    status ENUM('pending', 'in_progress', 'completed')
        DEFAULT 'pending',

    priority ENUM('low', 'medium', 'high')
        DEFAULT 'medium',

    due_date DATE NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,

    FOREIGN KEY (project_id)
        REFERENCES projects(id)
        ON DELETE CASCADE,

    FOREIGN KEY (assigned_by)
        REFERENCES users(id),

    FOREIGN KEY (assigned_to)
        REFERENCES users(id),

    INDEX idx_tasks_project (project_id),
    INDEX idx_tasks_assigned_to (assigned_to)
);

```




