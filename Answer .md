# Written answers

Answer reflection questions and explanations here. They are marked together with your code.

## Three-Tier Architecture

```text
+-----------------------------+
|          BROWSER            |
|      Presentation Layer     |
+-----------------------------+
              |
       HTTP Request
              v
+-----------------------------+
|   WEB/APPLICATION SERVER    |
|      Application Layer      |
+-----------------------------+
              |
        Database Query
              v
+-----------------------------+
|          DATABASE           |
|          Data Layer         |
+-----------------------------+
              |
          Data Result
              v
+-----------------------------+
|   WEB/APPLICATION SERVER    |
+-----------------------------+
              |
       HTTP Response
              v
+-----------------------------+
|          BROWSER            |
+-----------------------------+
```

- **Browser:** Displays the web page and sends HTTP requests.
- **Application Server:** Processes requests and communicates with the database.
- **Database:** Stores and retrieves application data.

## Network Trace Details

| Item | Value shown |
|---|---|
| Request URL | `chrome-search://local-ntp/` |
| HTTP Method | GET |
| Status Code | 200 OK |
| Request Content-Type | Not shown |
| Response Content-Type | `text/html; charset=UTF-8` |
| Response Format | HTML |

## Conclusion

The browser sends HTTP requests and receives HTTP responses. In a typical web application, the application server processes requests and communicates with the database when necessary.
