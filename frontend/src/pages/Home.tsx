import React from 'react';
import { Link } from 'react-router-dom';
import { RiRobot2Fill } from 'react-icons/ri';
import './Home.css';

const Home = () => {
  return (
    <div className="home-wrapper">

      {/* Glowing ChatGPT Icon — top right */}
      <div className="gpt-icon-corner">
        <RiRobot2Fill className="gpt-icon" />
        <div className="gpt-icon-glow" />
      </div>

      {/* Animated background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge">Powered by OpenAI GPT-4</div>

        <h1 className="hero-title">
          Meet&nbsp;
          <span className="gradient-text">MERN-GPT</span>
        </h1>

        <p className="hero-subtitle">
          Your intelligent AI companion — built on the MERN stack.
          Ask anything, get answers in seconds.
        </p>

        <div className="hero-actions">
          <Link to="/signup" className="btn-primary">
            Get Started Free
          </Link>
          <Link to="/login" className="btn-ghost">
            Sign In
          </Link>
        </div>

        {/* Chat preview card */}
        <div className="chat-preview">
          <div className="chat-preview-header">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="preview-title">MERN-GPT Chat</span>
          </div>
          <div className="chat-preview-body">
            <div className="chat-msg user-msg">
              <span>What can you help me with?</span>
            </div>
            <div className="chat-msg bot-msg">
              <RiRobot2Fill className="bot-avatar" />
              <span>
                I can answer questions, write code, explain concepts, summarise documents, and much more. Try me! 🚀
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;