# Answers

## 1. How to run
### 1. Start the backend
cd backend
npm install
node server.js

### 2. Start the frontend (new terminal) 
cd frontend
npm install
npm start

### 3. Open browser
http://localhost:3000

## 2. Stack choice
I chose React + Express + JSON file storage because I am actively 
learning the MERN stack. Express gave me a clean REST API, React 
handled the UI reactively, and JSON file storage was simple to justify 
for a mini-app — no database setup needed on a fresh machine.
A worse choice would have been plain HTML with localStorage — it 
wouldn't persist on the server side and wouldn't demonstrate any 
backend skills.

## 3. One real edge case
In server.js line 40, the PUT and DELETE routes convert req.params.id 
to a Number using Number(req.params.id). Without this, the strict 
equality check (e.id === id) would always fail because URL params are 
strings and our IDs are numbers, meaning updates and deletes would 
silently do nothing.

## 4. AI usage
I used Claude (claude.ai) throughout this project as a guide.
- Asked it to explain the project structure — it suggested React + Express + JSON
- Asked for help with the POST route — it gave me the structure, I fixed 
  the mistake of using DATA_FILE instead of the actual variables
- Asked for the filter logic in DELETE — it gave me the hint, I figured 
  out !== vs === myself
- One thing I changed: Claude suggested hardcoding test data in the POST 
  route initially. I changed it to use ...req.body so it accepts real input.

## 5. Honest gap
The app has no edit/update UI — the PUT route exists in the backend but 
there's no edit form in the frontend. With another day, I would add an 
inline edit mode to each table row so users can update expenses directly.