CREATE TABLE IF NOT EXISTS Category (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS Article (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(255) NOT NULL,
    image TEXT NOT NULL,
    preview TEXT NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(255) NOT NULL,
    dateWritten TEXT NOT NULL,  
    rating INTEGER,
    categoryId INTEGER NOT NULL,
    FOREIGN KEY (categoryId) REFERENCES Category(id)
);
