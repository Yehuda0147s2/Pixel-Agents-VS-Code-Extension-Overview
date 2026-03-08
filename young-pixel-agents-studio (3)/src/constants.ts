import { Agent, FileNode } from './types';

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'buddy',
    name: 'Buddy',
    level: 8,
    avatar: '😊',
    skills: ['API', 'Flask', 'Python'],
    progress: 80,
    status: 'Building',
    color: 'bg-emerald-500',
    model: 'DeepSeek'
  },
  {
    id: 'mia',
    name: 'Mia',
    level: 12,
    avatar: '😎',
    skills: ['React', 'TS', 'UI'],
    progress: 95,
    status: 'UI Design',
    color: 'bg-orange-500',
    model: 'ChatGPT-4'
  },
  {
    id: 'charlie',
    name: 'Charlie',
    level: 5,
    avatar: '🐘',
    skills: ['DB', 'Auth', 'Testing'],
    progress: 40,
    status: 'Testing',
    color: 'bg-blue-500',
    model: 'Gemini'
  },
  {
    id: 'devin',
    name: 'Devin',
    level: 10,
    avatar: '🚀',
    skills: ['API', 'Web'],
    progress: 0,
    status: 'Idle',
    color: 'bg-emerald-500',
    model: 'Gemini'
  },
  {
    id: 'studio',
    name: 'Studio',
    level: 1,
    avatar: '🏢',
    skills: ['IDE', 'Config'],
    progress: 0,
    status: 'Idle',
    color: 'bg-violet-500',
    model: 'Gemini'
  }
];

export const INITIAL_FILES: FileNode[] = [
  {
    id: 'root',
    name: 'my-flask-app',
    type: 'directory',
    children: [
      {
        id: 'app-py',
        name: 'app.py',
        type: 'file',
        language: 'python',
        content: `from flask import Flask, render_template
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///db'

db = SQLAlchemy(app)
login_manager = LoginManager(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True)
    password = db.Column(db.String(120))

@app.route('/')
def home():
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True)`
      },
      {
        id: 'templates',
        name: 'templates',
        type: 'directory',
        children: [
          { id: 'index-html', name: 'index.html', type: 'file', language: 'html', content: '<h1>Hello World</h1>' }
        ]
      },
      {
        id: 'static',
        name: 'static',
        type: 'directory',
        children: [
          { id: 'style-css', name: 'style.css', type: 'file', language: 'css', content: 'body { background: #f0f0f0; }' }
        ]
      },
      { id: 'reqs', name: 'requirements.txt', type: 'file', language: 'text', content: 'flask\nflask-sqlalchemy' },
      { id: 'readme', name: 'README.md', type: 'file', language: 'markdown', content: '# My Flask App\nBuilt with Young Pixel Agents Studio' }
    ]
  }
];
