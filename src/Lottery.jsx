import { useState } from "react";
import Ticket from "./Ticket";
import { sum, getTicket } from "./helper";
import "./Lottery.css";

export default function Lottery({ n, winningSum }) {
    let [ticket, setTicket] = useState(getTicket(n));
    let isWin = sum(ticket) === winningSum;

    let buyTicket = () => {
        setTicket(getTicket(n));
    }

    return (
        <div className="app">
            <div className="card">
                <h1 className="title">🎰 Lottery Game</h1>
                <div className="ticket">
                    <Ticket ticket={ticket} />
                </div>
                <br />
                <button onClick={buyTicket} className="btn">Buy New Ticket</button>
                {isWin && <h3 className="win">🎉 Congratulations! You Win!</h3>}
            </div>
        </div>
    );
}