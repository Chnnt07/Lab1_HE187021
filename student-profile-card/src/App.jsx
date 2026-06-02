// Các câu lệnh import luôn phải nằm ở ĐẦU file
import React, { Component } from 'react';
import './App.css'; 
import anh1 from './assets/anh1.jpg';

class App extends Component {
  constructor(props) {
    super(props);
  
    this.state = {
      isOnline: true,
      isDarkMode: false,
      likes: 0
    };
  }

  toggleStatus = () => {
    this.setState(prevState => ({ isOnline: !prevState.isOnline }));
  };

  toggleTheme = () => {
    this.setState(prevState => ({ isDarkMode: !prevState.isDarkMode }));
  };

  handleLike = () => {
    this.setState(prevState => ({ likes: prevState.likes + 1 }));
  };

  render() {

    const { isOnline, isDarkMode, likes } = this.state;


    const student = {
     avatar: anh1, 
    fullName: 'Chien Nguyen',
    studentID: 'HE 187021',
    className: 'SE2004NJ',
    major: 'Frontend Developer',
    hobbies: ['Football', 'Play game']
    };
    const { avatar, fullName, studentID, className, major, hobbies } = student;

    return (
      <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
        <div className="profile-card">
          
          <img src={avatar} alt="Student Avatar" className="avatar" />
          <h1 className="name">{fullName}</h1>
          <p className="info"><strong>MSSV:</strong> {studentID}</p>
          <p className="info"><strong>Lớp:</strong> {className}</p>
          <p className="info"><strong>Chuyên ngành:</strong> {major}</p>

          <div className="hobbies-section">
            <h3>Sở thích</h3>
            <div className="hobbies-list">
              {hobbies.map((hobby, index) => (
                <span key={index} className="hobby-pill">{hobby}</span>
              ))}
            </div>
          </div>

          <div className="status-section">
            <strong>Status:</strong> {isOnline ? 'Online' : 'Offline'}
            <span className={`status-dot ${isOnline ? 'online' : 'offline'}`}></span>
          </div>

          <div className="action-buttons">
            <button className="btn btn-blue" onClick={this.toggleStatus}>
              {isOnline ? 'Go Offline' : 'Go Online'}
            </button>
            <button className="btn btn-blue" onClick={this.toggleTheme}>
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>

          <div className="like-section">
            <button className="btn btn-like" onClick={this.handleLike}>
              Like 👍
            </button>
            <p className="like-count">Likes: {likes}</p>
          </div>

        </div>
      </div>
    );
  }
}

export default App;