import { Component } from "react";

type StateType = {
  time: Date;
};

export default class Bai7 extends Component<object, StateType> {
  private ID: number | undefined = undefined;
  constructor(props: object) {
    super(props);
    this.state = { time: new Date() };
  }

  componentDidMount(): void {
    this.ID = window.setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount(): void {
    if (this.ID) {
      clearInterval(this.ID);
    }
  }

  render() {
    return (
      <div style={{paddingLeft:50}}>Thoi gian hien tai: {this.state.time.toLocaleTimeString()}</div>
    );
  }
}