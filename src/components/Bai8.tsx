import { Component } from "react";

type StateType = {
  count: number;
};

export default class Bai8 extends Component<object, StateType> {
  id: number;
  constructor(props: object) {
    super(props);
    this.state = { count: 0 };
    this.id = 1;
  }

  componentDidMount(): void {
    this.id = window.setInterval(() => {
      this.setState((prev) => ({
        count: prev.count === 10 ? 0 : prev.count + 1,
      }));
    }, 1000);
  }

  componentWillUnmount(): void {
    if (this.id) {
      clearInterval(this.id);
    }
  }

  render() {
    return <div style={{paddingLeft:50}}>Count: {this.state.count}</div>;
  }
}