# NoSQL Database Laboratory

**Student:** Ayush Iyer  
**USN:** `1BF25CS059`  
**Course:** Database Management Systems Laboratory  
**Database:** MongoDB

## Overview

This workspace is a personal working copy for documenting and completing MongoDB laboratory exercises. It is organized by practical week and includes scripts, sample data, and execution notes.

> The initial exercise outline and some starter examples were adapted from a peer's publicly shared DBMS laboratory repository. The scripts should be reviewed, tested, and further developed as part of this submission; do not represent unmodified starter material as independently authored work.

## Software

- MongoDB Community Server
- MongoDB Shell (`mongosh`)
- MongoDB Compass

## Exercises

| Week | Topic | Focus |
|---|---|---|
| 09 | Restaurant database | Collections, inserts, filters, sorting, aggregation |
| 10 | Customer database | Grouping, conditional aggregation, min/max, CSV import/export |
| 11 | Student database | CRUD operations, updates, counts, CSV import/export |
| 12 | Employee database | Projection, filtering, sorting, updates, deletion, aggregation |

## Repository layout

```text
NoSQL-DBMS-Lab-Ayush/
├── README.md
├── Week-09/
│   └── week09_restaurant.js
├── Week-10/
│   └── week10_customer.js
├── Week-11/
│   └── week11_student.js
├── Week-12/
│   └── week12_employee.js
└── data/
    ├── customers.csv
    ├── customers.json
    ├── employees.csv
    ├── students.csv
    └── students.json
```

## Running the scripts

1. Start MongoDB and connect using MongoDB Compass or `mongosh`.
2. Open a terminal in this directory.
3. Run the required script, for example:

   ```bash
   mongosh "mongodb://localhost:27017" Week-09/week09_restaurant.js
   ```
4. Verify the results in the shell or MongoDB Compass.
5. For import/export practicals, use the CSV/JSON files under `data/` and verify the imported document counts.

## Before submission

- Execute every script against a clean local database.
- Capture your own screenshots of the commands and their outputs.
- Verify CSV/JSON imports and exports in your environment.
- Add your own observations and explain the aggregation pipelines during your viva.
- Ensure that the submitted files match the exact lab-manual questions.
## MongoDB Atlas – Execution Evidence

Screenshots of the MongoDB Atlas database, executed queries and output:

[View Execution Screenshots](https://drive.google.com/drive/folders/14nVQ2QAzLhmfQWJl6yQtFJxLXcpKV1W_?usp=sharing)

**Student:** Ayush Iyer  
**USN:** 1BF25CS059
