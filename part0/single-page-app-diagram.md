# 0.5: Single page app diagram

```mermaid
sequenceDiagram
	participant user
    participant browser
    participant server

	user->>browser: Joins the app
    browser->>server: GET /spa
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET /main.css
    activate server
    server-->>browser: the css file
    deactivate server

    browser->>server: GET /spa.js
    activate server
    server-->>browser: the JavaScript file
    deactivate server

    Note right of browser: The browser gets data via XMLHttpRequest
    browser->>server: GET /data.json
    activate server
    server-->>browser: [{ "content": "HTML is easy", "date": "2023-1-1" }, ... ]
    deactivate server

	browser->>user: Renders the notes
	Note left of browser: redrawNotes()
	
```