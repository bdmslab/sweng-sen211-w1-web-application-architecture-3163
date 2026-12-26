# SEN211 -- Exercise 1.1

## Web Application Request--Response Architecture

**Name:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\
**Matric No.:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

## Three-Tier Architecture

``` mermaid
flowchart TD
    A["Browser<br/>Presentation Layer"]
    B["Web/Application Server<br/>Application Layer"]
    C[("Database<br/>Data Layer")]

    A -- "HTTP request" --> B
    B -- "Database query" --> C
    C -- "Data result" --> B
    B -- "HTTP response" --> A
```

-   **Browser:** Displays the web page and sends HTTP requests.
-   **Application Server:** Processes requests and communicates with the
    database.
-   **Database:** Stores and retrieves application data.

## Network Trace Details

Complete these details from your actual browser Network tab.

  Item                    Observed value
  ----------------------- ------------------------------------------
  Request URL             \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
  HTTP Method             \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
  Status Code             \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
  Request Content-Type    \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
  Response Content-Type   \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
  Response Format         \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

## Network Screenshot

Insert your genuine Chrome DevTools Network screenshot here. It should
show the selected request and its Headers details.

## Conclusion

The browser sends HTTP requests to the application server. The server
processes the requests and communicates with the database when
necessary. It then sends an HTTP response back to the browser.
