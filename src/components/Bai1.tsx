import React, { Component } from "react";
import type { CSSProperties ,FormEvent} from "react";

interface State {
  email: string;
}
export default class Bai1 extends Component<object, State> {
  constructor(props: object) {
    super(props);

    this.state = {
      email: "",
    };
  }
  handChange=(event:React.ChangeEvent<HTMLInputElement >)=>{
        this.setState({
            email:event.target.value
        })
    }
    handSubmit=(event:FormEvent<HTMLFormElement>)=>{
        event.preventDefault()
        const user={
            emial:this.state.email
        }
        console.log(user)
    }
  render() {
    
    const styleForm: CSSProperties = {
      display: "flex",
      flexDirection: "column",
      gap:10
    };
    return (
      <div style={{paddingLeft:50}}>
        <h2>Form</h2>
        <form style={styleForm} onSubmit={this.handSubmit}>
          <label htmlFor="email">Email</label>
          <input style={{height:20,width:200}} type="email" name="email" value={this.state.email} onChange={this.handChange}/>
        <button style={{width:100, border: '1px solid black'}} type="submit" >Submit</button>
        </form>
      </div>
    );
  }
}
