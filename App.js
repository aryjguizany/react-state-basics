import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "john Doe", // Person's full name
        bio: "A skilled software engineer passionate about building modern web applications and learning new technologies.", // Short biography
        imgSrc: "https://imgv3.fotor.com/images/homepage-feature-card/Car-PNG.jpg",
        profession: "Software Engineer", // Profession
      },
      shows: false, // Boolean to toggle profile visibility
      mountedTime: 0, // Counter for seconds since component mounted
    };
    this.interval = null; // Store the interval ID for timer
  }

  componentDidMount() {
    // Start a timer when the component mounts
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear the timer when the component unmounts
    clearInterval(this.interval);
  }

  // Toggle showing/hiding the profile
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <h1 className="title">React Class Component Checkpoint</h1>

        <button className="toggle-btn" onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="profile-card">
            <img src={person.imgSrc} alt="profile" className="profile-img" />
            <h2 className="profile-name">{person.fullName}</h2>
            <h4 className="profile-profession">{person.profession}</h4>
            <p className="profile-bio">{person.bio}</p>
          </div>
        )}

        <h3 className="timer">
          ⏱ Time since component mounted: {mountedTime} seconds
        </h3>
      </div>
    );
  }
}

export default App;
