import React, { Component } from "react";
import Person1 from "./assets/person.jpg"
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "Howell Iheme",
        bio: "I am a full-stack developer passionate about React and Node.js.",
        imgSrc:{Person1},
        profession: "Frontend Developer",
      },
      shows: false,
      mountedTime: 0,
    };
  }

  // Lifecycle method: when component is mounted
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000); // increase every second
  }

  // Cleanup the interval when component is unmounted
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleProfile = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <h1>React Class Component Checkpoint</h1>
        <button onClick={this.toggleProfile}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img src={Person1} alt="Profile" />
            <h2>{Person.fullName}</h2>
            <p><strong>Bio:</strong> {Person.bio}</p>
            <p><strong>Profession:</strong> {Person.profession}</p>
          </div>
        )}

        <p>Component has been mounted for {mountedTime} second(s).</p>
      </div>
    );
  }
}

export default App;
