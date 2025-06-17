# 0.4: New note diagram

```mermaid
sequenceDiagram
	participant user
    participant browser
    participant server

	user->>browser: Button Save is clicked
    browser->>server: POST /new_note
    Note right of browser: Send the user input to the server {note}
    activate server
    Note left of server: Push new note to data.json {content: note, date}
    server-->>browser: 302: URL redirect
    deactivate server
    
    Note left of server: The server asks a browser to refresh the page
    
	browser->>server: GET [notes, main.css, main.js, data.json]
    activate server
    server-->>browser: HTML document, CSS, JS file, [{...}]
    deactivate server

    browser->>user: Result
```

