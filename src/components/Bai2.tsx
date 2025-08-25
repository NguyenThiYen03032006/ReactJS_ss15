import { Component } from "react";

type StateType = {
  color: string;
  showColor:string
};

export default class Bai2 extends Component<object, StateType> {
  constructor(props:object) {
    super(props);
    this.state = { color: "#000" ,showColor:''};
  }

  handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valueInput = e.target.value;
    this.setState({ color: valueInput });
  };

  handleSunmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.setState({showColor:this.state.color})
  };

  render() {
    return (
      <form onSubmit={this.handleSunmit} style={{paddingLeft:50}}>
        <label htmlFor="email">
          Color: <span>{this.state.showColor}</span>
        </label>
        <br />
        <input
          type="color"
          value={this.state.color}
          onChange={this.handleInput}
        />
        <br />
        <button type="submit">submit</button>
      </form>
    );
  }
}