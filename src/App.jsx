// src/App.jsx
import './App.css';
import { useState } from "react";

const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
    },
  ]);
  const [totalStrength, setTotalStrength] = useState(0);
  const [totalAgility, setTotalAgility] = useState(0);


  const handleAddFighter = (props) => {
    //console.log("props=", props);   

    if (props.character.price < money) {
      let remainingZombies = zombieFighters.filter((item) => item.id != props.character.id);
      //console.log("remaining zombies = ", remainingZombies);
      let playerCost = money - props.character.price;

      //modify total strength accordingly
      let updatedStrength = totalStrength + props.character.strength;
      //modify total agility accordingly
      let updatedAgility = totalAgility + props.character.agility;

      //set the state variables
      setMoney(playerCost);
      setTeam([...team, {
        id: props.character.id,
        name: props.character.name,
        img: props.character.img,
        price: props.character.price,
        strength: props.character.strength,
        agility: props.character.agility
      }]);
      setZombieFighters(remainingZombies);
      setTotalStrength(updatedStrength);
      setTotalAgility(updatedAgility);
    } else {
      console.log('Not enough money to add fighter ', props.character.name);
    }
  }

  const handleRemoveFighter = (props) => {
    let updatedZombies = [...zombieFighters, { id: props.item.id, name: props.item.name, img: props.item.img, price: props.item.price, strength: props.item.strength, agility: props.item.agility }];
    let filteredTeam = team.filter((item) => item.id != props.item.id);
    //console.log("remaining zombies = ", remainingZombies);
    let playerCost = money + props.item.price;

    //modify total strength
    let updatedStrength = totalStrength - props.item.strength;
    //modify total agility accordingly
    let updatedAgility = totalAgility - props.item.agility;

    setMoney(playerCost);
    setTeam(filteredTeam);
    setZombieFighters(updatedZombies);
    setTotalStrength(updatedStrength);
    setTotalAgility(updatedAgility);
  }

  return (
    <div id="root">
      <h1>Zombie Fighters</h1>
      <h2>Money:{money}</h2>
      <h2>Team Strength: {totalStrength > 0 ? totalStrength : 0}</h2>
      <h2>Team Agility: {totalAgility > 0 ? totalAgility : 0}</h2>
      <h2>Team </h2>
      <ul>{team.length === 0 ? "Pick some team members!" : team.map((item) => (
        <li key={item.id}>
          <img src={item.img} />
          <h3>{item.name} </h3>
          <p>Price: {item.price} </p>
          <p>Strength: {item.strength} </p>
          <p>Agility: {item.agility}</p>
          <button id="btnRemoveCharacter" className="btnRemove" onClick={() => handleRemoveFighter({ item })}>Remove</button>
        </li>
      ))}</ul>
      <h2>Fighters</h2>
      <ul>
        {zombieFighters.map((character) => (
          <div key={character.id}>
            <li key={character.id}>
              <img src={character.img} />
              <h3>{character.name} </h3>
              <p>Price: {character.price} </p>
              <p>Strength: {character.strength} </p>
              <p>Agility: {character.agility}</p>
              <button id="btnAddCharacter" className="btnAdd" onClick={() => handleAddFighter({ character })}>Add</button>
            </li>
          </div>
        ))}
      </ul>
    </div>

  );
}

export default App
