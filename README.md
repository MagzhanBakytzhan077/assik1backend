# Variant 11 — Car Rental (A1)

## Student Information

- Name: Bakytzhan Magzhan
- Student ID: 1
- Course: Web Technologies 2 (Back End)
- Variant: 11

## Project Description

This project is a simple car rental calculator using Node.js.
It calculates the rental cost based on the daily rate, rental
dates, insurance type and driver age.

## Features

- Rental cost calculation
- Weekend surcharge (10%)
- Full insurance (25%)
- Young driver fee (3000 KZT per day)
- Deposit calculation (30%)
- Input validation
- Calculation history
- REST API
- HTTP error handling

## How to Run

Recommended version: Node.js 24 LTS.

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Start the server:

```bash
npm start
```

Open http://localhost:3000 in your browser.

Default port: 3000.
The port can be changed using the PORT environment variable.
No external dependencies are used.

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | / | Main page |
| GET | /style.css | CSS styles |
| POST | /calculate | HTML result |
| GET | /api/calculate | JSON result |
| GET | /api/history?limit=20 | Calculation history |
| DELETE | /api/history | Clear history |
| GET | /about | Student information |
| GET | /history | Last 10 calculations |

## Calculation Example

- Daily rate: 10000 KZT
- Start date: 2026-12-11
- End date: 2026-12-14
- Driver age: 21
- Insurance: Full

### Result

| Description | Value |
|---|---:|
| Rental days | 3 |
| Weekend days | 2 |
| Subtotal | 30000 KZT |
| Weekend fee | 2000 KZT |
| Insurance | 8000 KZT |
| Young driver fee | 9000 KZT |
| Deposit | 14700 KZT |
| Total | 49000 KZT |

## Decisions

- The return date is not included in the rental period.
- Full insurance is calculated after the weekend surcharge
  and before the young driver fee.
- Drivers under 23 pay an additional fee.
- The deposit is separate from the total rental cost.
- Driver age must be between 18 and 100.
- Daily rate must be between 0.01 and 100000000 KZT.
- A promise queue is used to prevent problems with
  concurrent history writes.

## Screenshots

### Main Page

![Main Page](screenshots/home.png)

### Calculation Result

![Calculation Result](screenshots/result.png)

### About Page

![About Page](screenshots/about.png)

### 200 OK

![200 OK](screenshots/api-200.png)

### 400 Bad Request

![400 Bad Request](screenshots/api-400.png)

### 404 Not Found

![404 Not Found](screenshots/api-404.png)

### 405 Method Not Allowed

![405 Method Not Allowed](screenshots/api-405.png)

### 204 No Content

![204 No Content](screenshots/api-204.png)

### 413 Payload Too Large

![413 Payload Too Large](screenshots/api-413.png)

## Testing

The project was tested using Node.js built-in tests
and Postman.

- Total tests: 8
- Passed: 8
- Failed: 0

HTTP status 500 was not tested manually.

![Tests](screenshots/tests.png)

## Conclusion

This project helped me understand Node.js, HTTP methods,
API endpoints, input validation, error handling and
automated testing.

