# FindIt – Lost and Found Management System

A Data Structures and Algorithms Based Project

## Project Overview

**FindIt** is a Lost and Found Management System developed using **C++** for the backend and **HTML, CSS, and JavaScript** for the frontend. The main purpose of this project is to provide a digital platform where users can manage lost and found item reports efficiently.

The system allows users to add, search, view, and delete reports. It also provides functionality for processing found items, undoing the most recent addition, viewing statistics, and managing report categories.

The project demonstrates the practical implementation of fundamental **Data Structures and Algorithms (DSA)** concepts in a real-world application.

## Objectives

- To develop a digital Lost and Found Management System.
- To implement data structures in a practical C++ application.
- To provide an easy-to-use interface for managing lost and found reports.
- To make searching and organizing reports more efficient.
- To demonstrate the integration of a C++ backend with a web-based frontend.
- To maintain report records using JSON file storage.

## Technologies Used

| Technology | Purpose |
|---|---|
| C++ | Backend logic and data structure implementation |
| HTML | Frontend structure |
| CSS | Frontend styling and layout |
| JavaScript | Frontend functionality and backend communication |
| JSON | Data exchange and file-based storage |
| cpp-httplib | HTTP server and API communication |
| nlohmann/json | JSON parsing and handling |
 
## Key Features

- **Add Reports:** Add new Lost or Found item reports with relevant details.
- **View Reports:** Display all available reports.
- **Search Reports:** Search reports by ID, item name, category, and location.
- **Delete Reports:** Remove reports using their unique IDs.
- **Process Found Items:** Process pending Found reports and update their status to Resolved.
- **Undo Last Addition:** Undo the most recently added report.
- **Category Management:** Display and manage unique item categories.
- **Statistics:** View report statistics, including Lost, Found, and Resolved reports.
- **Persistent Storage:** Save and retrieve report records through a JSON file.
- **Frontend Interface:** Interact with the system through a web-based user interface.

## Data Structures Implemented

A major part of FindIt is the practical implementation of different data structures in C++.

### 1. Binary Search Tree (BST)
Used to store and manage reports using their unique IDs. It supports insertion, searching, deletion, traversal, and report organization.

### 2. Stack
Used to maintain the history of recently added reports. It follows the **Last In, First Out (LIFO)** principle and supports the Undo Last Addition feature.

### 3. Queue
Used to manage pending Found reports. It follows the **First In, First Out (FIFO)** principle, ensuring that reports are processed in the order they enter the queue.

### 4. Set
Used to maintain unique item categories and prevent duplicate category entries.

### 5. Tree Traversal and Other Algorithms
The project also uses tree traversal techniques for retrieving reports, collecting categories, calculating statistics, and determining tree height.

## Project Architecture

The project follows a frontend-backend architecture:

- **Frontend:** HTML, CSS, and JavaScript provide the user interface and handle user interactions.
- **Backend:** C++ manages application logic, report operations, and data structure implementation.
- **Communication:** HTTP requests and JSON data are used for communication between the frontend and backend.
- **Storage:** A JSON file (`reports_data.json`) is used to store report records.

## Report Information

Each report contains the following information:

- Report ID
- Report Type (Lost / Found)
- Item Name
- Category
- Color
- Location
- Date
- Description
- Status
- Processing Information

## Project Workflow

1. The user interacts with the frontend interface.
2. The frontend sends the required request to the C++ backend.
3. The backend performs the requested operation using the appropriate data structure.
4. The system returns the result in JSON format.
5. JavaScript updates the frontend to display the result.
6. Report information is saved in the JSON file to maintain records.

## Installation and Setup

### Prerequisites

- C++ compiler
- Visual Studio or another compatible C++ development environment
- Visual Studio Code
- Modern web browser
- Required C++ header libraries:
  - `httplib.h`
  - `json.hpp` (nlohmann/json)

### Steps to Run

1. Clone or download this repository.
2. Open the C++ backend project in Visual Studio.
3. Ensure that the required header libraries are properly configured.
4. Build and run the C++ backend server.
5. Open the frontend project in Visual Studio Code.
6. Run the frontend using a local development server or the project's configured frontend setup.
7. Use the application through your web browser.

**Note:** The backend and frontend must be running with the correct communication configuration for the application to work properly.

## Team Members

This project was developed collaboratively by the following two team members:

Team Member 1: **Ammal Rizwan** 
Team Member 2: **Karishma Qudrat**

### Team Contributions

Both team members contributed to the planning, development, implementation, and testing of the FindIt system.

Responsibilities included:

- Designing and implementing the C++ backend.
- Implementing data structures and their operations.
- Developing the frontend using HTML, CSS, and JavaScript.
- Integrating frontend and backend functionality.
- Testing system features and handling errors.

## Academic Purpose

FindIt was developed as an academic project to demonstrate the practical application of **Data Structures and Algorithms using C++**. It connects theoretical DSA concepts with a functional software application while providing experience in frontend development, backend programming, and system integration.

---

**Project Name:** FindIt – Lost and Found Management System  
**Backend:** C++  
**Frontend:** HTML, CSS, JavaScript  
**Storage:** JSON  
**Project Type:** Data Structures and Algorithms Based Application
