SARANG GAMES — VERSION 2
========================

FILES
-----
index.html   Public gaming studio website
style.css    Main design, responsive layout and 3D-style effects
app.js       Game cards, game detail modal, trailer embeds and animations
admin.html   Demo admin login and dashboard
admin.css    Admin dashboard styles
admin.js     Local game catalogue management

RUN IN VS CODE
--------------
1. Extract this ZIP file.
2. Open the extracted "sarang-games-v2" folder in VS Code.
3. Install the "Live Server" extension.
4. Right-click index.html and choose "Open with Live Server".
5. Open admin.html in the same browser to use the demo admin dashboard.

DEMO ADMIN LOGIN
----------------
Username: admin
Password: Sarang@123

IMPORTANT SECURITY NOTE
-----------------------
This is a front-end demo. Admin login is NOT secure. Game edits are saved in
the browser's localStorage and only appear in that same browser/device.
Anyone who can inspect the JavaScript can see the demo credentials.
Do not publish this admin page as a real protected dashboard.

For a real online admin system, use a backend (for example Node.js) with
server-side authentication, hashed passwords, database storage, validation,
and access controls. Never put real passwords or secret API keys in frontend
JavaScript.

TRAILERS
--------
The trailer IDs in app.js are sample YouTube embed IDs. Replace each "video"
value with the ID of a YouTube video you own or are allowed to embed.
Example: https://www.youtube.com/watch?v=VIDEO_ID
The ID is the part after "v=".

IMAGES
------
The example artwork uses remote Unsplash image URLs, so internet access is
needed for those images. You can replace the image URLs in app.js with your
own hosted artwork.

GAME CATALOGUE
--------------
The public site reads games from localStorage key "sg_games". The admin page
writes to the same key. Open both pages in the same browser profile.
