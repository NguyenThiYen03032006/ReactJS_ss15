import React, { Component } from "react";
import type { FormEvent, CSSProperties } from "react";
interface State {
  date: string;
  showDate:string
}

export default class Bai3 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      date: "",
      showDate:''
    };
  }
  handChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      date: event.target.value,
    });
  };
  handSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({
        showDate:this.state.date
    })
  };
  render() {
    const styleForm: CSSProperties = {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      width: 100,
    };
    return (
      <div style={{paddingLeft:50}}>
        <form action="" onSubmit={this.handSubmit} style={styleForm}>
          <p>Ngay sinh: {this.state.showDate}</p>
          <input
            type="date"
            value={this.state.date}
            onChange={this.handChange}
          />
          <button type="submit" style={{width:100, border: '1px solid black'}}>Submit</button>
        </form>
      </div>
    );
  }
}
