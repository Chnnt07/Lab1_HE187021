import React, { useState } from 'react';
import './App.css'; // Import file CSS
import myAvatar from './assets/anh1.jpg';

function App() {
  // 2. Student Profile Card & 10. ES6 Objects/Arrays
  // Lưu thông tin sinh viên vào một JavaScript object
  const student = {
    avatar: myAvatar,
    fullName: 'Chien Nguyen',
    studentID: 'HE 187021',
    className: 'SE2004NJ',
    major: 'Frontend Developer',
    hobbies: ['Football', 'Play game']
  };

  // 10. ES6 Destructuring
  const { avatar, fullName, studentID, className, major, hobbies } = student;

  // 6, 7, 8. Quản lý State với useState hook
  const [isOnline, setIsOnline] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [likes, setLikes] = useState(0);

  // 10. ES6 Arrow functions cho các handler
  const toggleStatus = () => setIsOnline(!isOnline);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const handleLike = () => setLikes(likes + 1);

  return (
    // 7. Dark Mode & 10. ES6 Template literals: Thay đổi class dựa trên state isDarkMode
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      
      {/* 9. CSS Styling: Card container */}
      <div className="profile-card">
        
        {/* 4. Render Dynamic Data */}
        <img src={avatar} alt="Student Avatar" className="avatar" />
        <h1 className="name">{fullName}</h1>
        <p className="info"><strong>MSSV:</strong> {studentID}</p>
        <p className="info"><strong>Lớp:</strong> {className}</p>
        <p className="info"><strong>Chuyên ngành:</strong> {major}</p>

        {/* 5. Render Hobby List using map() */}
        <div className="hobbies-section">
          <h3>Sở thích</h3>
          <div className="hobbies-list">
            {hobbies.map((hobby, index) => (
              <span key={index} className="hobby-pill">{hobby}</span>
            ))}
          </div>
        </div>

        {/* 6. Online / Offline Status */}
        <div className="status-section">
          <strong>Status:</strong> {isOnline ? 'Online' : 'Offline'}
          <span className={`status-dot ${isOnline ? 'online' : 'offline'}`}></span>
        </div>

        {/* Nút điều khiển trạng thái và giao diện */}
        <div className="action-buttons">
          <button className="btn btn-blue" onClick={toggleStatus}>
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
          <button className="btn btn-blue" onClick={toggleTheme}>
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        {/* 8. Like Counter Feature */}
        <div className="like-section">
          <button className="btn btn-like" onClick={handleLike}>
            Like 👍
          </button>
          <p className="like-count">Likes: {likes}</p>
        </div>

      </div>
    </div>
  );
}

export default App;