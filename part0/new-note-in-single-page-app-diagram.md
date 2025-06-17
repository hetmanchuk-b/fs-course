# 0.6: New note in Single page app diagram

```mermaid
sequenceDiagram
	participant user
    participant browser
    participant server

	user->>browser: Button Save is clicked
	browser->>user: Update notes list
    Note left of browser: Updates list without reloading the page
    browser->>server: POST /new_note_spa
    
	activate server
    Note right of browser: Send the user input to the server {note}
    Note left of server: Push new note to data.json {content: note, date}
    server-->>browser: 201: Created
    deactivate server
```