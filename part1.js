const breakLine = (questionNumber) =>
  console.log(`\n${questionNumber}:---------------`);

import {
  writeFile,
  writeFileSync,
  readFileSync,
  unlink,
  mkdirSync,
  existsSync,
} from "fs";

import {
  basename,
  join,
  extname,
  parse,
  isAbsolute,
  resolve,
  dirname,
} from "path";

import { EventEmitter } from "events";
import { platform, arch } from "os";

/*
    1. Write a function that logs the current file path and directory. (0.5 Grade)
*/
breakLine("Q1. ");

function logFilePathAndDir() {
  const filePath = import.meta.url;
  const dirPath = dirname(filePath);

  console.log({ File: filePath, Dir: dirPath });
}

logFilePathAndDir();

/*
  2. Write a function that takes a file path and returns its file name. (0.5 Grade)
*/
breakLine("Q2. ");

function getFileName(filePath) {
  return basename(filePath);
}

const filePath = "/path/to/your/file.txt";
console.log(getFileName(filePath)); // Output: file.txt

/*  
3. Write a function that builds a path from an object (0.5 Grade)
*/
breakLine("Q3. ");

function buildPath({ dir, name, ext }) {
  return join(dir, name + ext);
}

const fileInfo = { dir: "/folder", name: "app", ext: ".js" };
console.log(buildPath(fileInfo)); // Output: /folder/app.js

/*
4. Write a function that returns the file extension from a given file path. (0.5 Grade)
*/
breakLine("Q4. ");

function getFileExtension(filePath) {
  return extname(filePath);
}

const filePath2 = "/docs/readme.md";
console.log(getFileExtension(filePath2)); // Output: .md

/*
5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
*/
breakLine("Q5. ");
function parsePath(filePath) {
  const parsed = parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}

const filePath3 = "/home/app/main.js";
console.log(parsePath(filePath3)); // Output: { Name: 'main', Ext: '.js' }

/*
6. Write a function that checks whether a given path is absolute. (0.5 Grade)
*/
breakLine("Q6. ");

function isAbsolutePath(filePath) {
  return isAbsolute(filePath);
}

const filePath4 = "/home/user/file.txt";
console.log(isAbsolutePath(filePath4)); // Output: true

/*
7. Write a function that joins multiple segments (0.5 Grade)
*/
breakLine("Q7. ");

function joinSegments(...segments) {
  return join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));

/*
8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
*/
breakLine("Q8. ");

function resolvePath(relativePath) {
  return resolve(relativePath);
}

const relativePath = "./index.js";
console.log(resolvePath(relativePath)); // Output: /home/user/project/src/index.js

/*
9. Write a function that joins two paths. (0.5 Grade)
*/
breakLine("Q9. ");

function joinTwoPaths(path1, path2) {
  return join(path1, path2);
}
const path1 = "/folder1";
const path2 = "folder2/file.txt";
console.log(joinTwoPaths(path1, path2)); // Output: /folder1/folder2/file.txt

/*
10. Write a function that deletes a file asynchronously. (0.5 Grade)
*/

let createdTextFileToDelete = "file.txt";

writeFileSync(createdTextFileToDelete, "Hello, World!");

function deleteFileAsync(filePath) {
  unlink(filePath, (err) => {
    breakLine("Q10. ");

    if (err) {
      console.error(`Error deleting file: ${err}`);
      return;
    }
    console.log(`The ${basename(filePath)} is deleted.`);
  });
}

deleteFileAsync(createdTextFileToDelete);

/*11. Write a function that creates a folder synchronously. (1 Grade)*/

breakLine("Q11. ");

function createFolderSync(folderPath) {
  try {
    mkdirSync(folderPath);
    console.log("Success");
  } catch (err) {
    console.error(`Error creating folder: ${err}`);
  }
}
createFolderSync("newFolder");

/*
12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
*/
breakLine("Q12. ");

const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");

/* 13. Emit a custom "login" event with a username parameter. (0.5 Grade) */

breakLine("Q13. ");
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");

/*14. Read a file synchronously and log its contents. (1 Grade)*/

breakLine("Q14. ");
console.log(readFileSync("./notes.txt", "utf-8"));

/* 15. Write asynchronously to a file. (1 Grade) */
writeFile("./async.txt", "Async save", (err) => {
  breakLine("Q15. ");
  if (err) console.error(`Error writing to file: ${err}`);

  console.log("File written successfully.");
});

/* 16. Check if a directory exists. (0.5 Grade)*/
breakLine("Q16. ");

function checkDirectoryExists(dirPath) {
  if (!existsSync(dirPath)) {
    console.log("false");
  }
  console.log("true");
}

checkDirectoryExists("./notes.txt");

/*17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)*/
breakLine("Q17. ");

function getOSInfo() {
  return { Platform: platform(), Arch: arch() };
}

console.log(getOSInfo());
