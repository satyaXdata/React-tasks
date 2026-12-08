import React, { Component } from 'react'
import './task3.css'
export default class Task3 extends Component {
    constructor(props){
        super(props)
        this.state={
            count:0
        }
    }
     handleIncrement=()=>{
        this.setState({count:this.state.count+1})
    }
    handleDecrement=()=>{
        if (this.state.count>0){
            this.setState({count:this.state.count-1})
        }
    }
    handleReset=()=>{
        this.setState({count:0})
    }
  render() {
    return (
      <>
        <div className="container">
        <div className="con-head">
            <h2>Task :Count using  State Component</h2>
        </div>
        <div className="con-main">
            <h3>Current Count</h3>
            <h1>{this.state.count}</h1>
        </div>
        <div className="con-btn">
            <button onClick={this.handleIncrement}>Increment</button>
            <button onClick={this.handleDecrement}>Decrement</button>
            <button onClick={this.handleReset}>Reset</button>
        </div>
      </div>
      </>
    )
  }
}
