import React, { Component } from 'react'
import type { FormEvent,CSSProperties } from 'react'
interface State{
    value:string;
    showValue:string
}
export default class Bai4 extends Component<object,State> {
    constructor(props:object){
        super(props)
        this.state={
            value:'',
            showValue:''
        }
    }
    handChange=(event: React.ChangeEvent<HTMLInputElement>)=>{
        this.setState({
            value:event.target.value
        })
    }
    handSubmit=(event: FormEvent<HTMLFormElement>)=>{
        event.preventDefault()
        this.setState({
            showValue:this.state.value
        })
    }
  render() {
    const styleForm: CSSProperties = {
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: 200,
        };
    return (
      <div style={{paddingLeft:50}}>
        <form action="" style={styleForm} onSubmit={this.handSubmit}>
            <p>Tien do hoan thanh: {this.state.showValue} %</p>
            <input type="range" value={this.state.value} onChange={this.handChange}/>
            <button type='submit'  style={{width:100, border: '1px solid black'}}>Submit</button>
        </form>
      </div>
    )
  }
}
