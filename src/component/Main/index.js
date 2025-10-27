import { Component } from "react";
import "./index.css";

class Main extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: "about", // default tab
    };
  }

  handleTabClick = (tabName) => {
    this.setState({ activeTab: tabName });
  };

  renderContent() {
    const { activeTab } = this.state;

    switch (activeTab) {
      case "about":
        return (
          <p className="para">
            
Hello! I’m Dave, your sales rep here from Salesforce. <br/> I’ve been working at this awesome company for 3 years now. I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...</p>        );

      case "experience":
        return (
          <p className="para">
           Hello! I’m Dave, your sales rep here from Salesforce. <br/> I’ve been working at this awesome company for 3 years now. I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...</p>
        );

      case "recommended":
        return (
          <p className="para">
           Hello! I’m Dave, your sales rep here from Salesforce. <br/> I’ve been working at this awesome company for 3 years now. I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...
          </p>
        );

      default:
        return null;
    }
  }

  render() {
    const { activeTab } = this.state;

    return (
      <div className="background">
        <div className="left"></div>

        <div className="second">
          {/* First Block */}
          <div className="right">
            <div className="image-container">
              <img
                className="image"
                src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761326361/Vector_cccw9m.png"
                alt="vector"
              />
              <img
                className="image"
                src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761326491/Frame_1000002250_lj9po6.png"
                alt="frame"
              />
            </div>

            <div className="items-container">
              <div className="session">
                <p
                  className={`head ${
                    activeTab === "about" ? "active-tab" : ""
                  }`}
                  onClick={() => this.handleTabClick("about")}
                >
                  About Me
                </p>
                <p
                  className={`head ${
                    activeTab === "experience" ? "active-tab" : ""
                  }`}
                  onClick={() => this.handleTabClick("experience")}
                >
                  Experiences
                </p>
                <p
                  className={`head ${
                    activeTab === "recommended" ? "active-tab" : ""
                  }`}
                  onClick={() => this.handleTabClick("recommended")}
                >
                  Recommended
                </p>
              </div>

              {this.renderContent()}
            </div>
          </div>

          {/* Second Block */}
          <div className="right">
            <div className="image-container">
              <img
                className="image"
                src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761326361/Vector_cccw9m.png"
                alt="vector"
              />
              <img
                className="image"
                src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761326491/Frame_1000002250_lj9po6.png"
                alt="frame"
              />
            </div>

            <div className="items-container">
              <div className="session-bottom2">
                <p className="gallery">Gallery</p>
                <div className="bottom-container">
                  <p className="head">+ ADD IMAGE</p>
                  <div>
                    <img
                      className="arrow"
                      src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761559406/Group_28_dxfnan.png"
                      alt="arrow1"
                    />
                    <img   className="arrow"
                      src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761584712/Group_28_1_aiu9rh.png"
                      alt="arrow2"
                    />
                  </div>
                </div>
              </div>

              <img
                className="images"
                src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761555706/2dffd2b71745c822191edd472339021e67b723d0_1_aryxbm.jpg"
                alt="img1"
              />
              <img
                className="images"
                src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761555706/2dffd2b71745c822191edd472339021e67b723d0_1_aryxbm.jpg"
                alt="img2"
              />
              <img
                className="images"
                src="https://res.cloudinary.com/dpuggyn4d/image/upload/v1761555706/2dffd2b71745c822191edd472339021e67b723d0_1_aryxbm.jpg"
                alt="img3"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Main;
