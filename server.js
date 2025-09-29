// index.js

const http = require("http");
const fs = require("fs");
const cowsay = require("cowsay");
const dns = require("dns");

// Get website from terminal arguments
const website = process.argv[2];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");

  if (req.url === "/") {
    // Endpoint: "/"
    res.write("<h1>WELCOME TO EMPLOYEE MANAGEMENT SYSTEM</h1>");
    res.end();

  } else if (req.url === "/writeinfile") {
    // Endpoint: "/writeinfile"
    fs.writeFile("employee.txt", "Employee names are as follows:\n", (err) => {
      if (err) {
        res.write("<h1>Something went wrong while writing file!</h1>");
        res.end();
      } else {
        res.write("<h1>Data has been written in the file</h1>");
        res.end();
      }
    });

  } else if (req.url === "/enternames") {
    // Endpoint: "/enternames"
    const employees = ["Krush", "Kruswati", "Ramya", "Vrinda", "Swati"];
    const data = employees.join("\n") + "\n";

    fs.appendFile("employee.txt", data, (err) => {
      if (err) {
        res.write("<h1>Something went wrong while adding names!</h1>");
        res.end();
      } else {
        res.write("<h1>All the names added in the file</h1>");
        res.end();
      }
    });

  } else if (req.url === "/alldetails") {
    // Endpoint: "/alldetails"
    fs.readFile("employee.txt", "utf8", (err, data) => {
      if (err) {
        res.write("<h1>Something went wrong while reading file!</h1>");
        res.end();
      } else {
        // Use cowsay to display
        res.write("<pre>" + cowsay.say({ text: data }) + "</pre>");
        res.end();
      }
    });

  } else if (req.url === "/address") {
    // Endpoint: "/address"
    if (!website) {
      res.write("<h1>Please provide a website in terminal arguments</h1>");
      res.end();
    } else {
      dns.lookup(website, (err, address) => {
        if (err) {
          res.write(`<h1>Unable to find IP address of ${website}</h1>`);
          res.end();
        } else {
          res.write(`<h1>The IP Address is '${address}'</h1>`);
          res.end();
        }
      });
    }

  } else if (req.url === "/delete") {
    // Endpoint: "/delete"
    fs.unlink("employee.txt", (err) => {
      if (err) {
        res.write("<h1>Something went wrong while deleting file!</h1>");
        res.end();
      } else {
        res.write("<h1>File has been deleted</h1>");
        res.end();
      }
    });

  } else {
    // Invalid Endpoint
    res.write("<h1>404 Error! Page not found.</h1>");
    res.end();
  }
});

// Start server
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  if (website) console.log(`Website for IP lookup: ${website}`);
});
