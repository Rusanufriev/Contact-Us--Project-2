import React from "react";
import styles from "./Navigation.module.css";

const Navigation = () => {

    // const arr1 = [7, 1, 3, 5];
    // const arr2 = [8, 2, 4, 6,];

    // const Sorted = [...arr1, ...arr2].sort((a, b) => a - b)
    // console.log(Sorted);
    // // [1, 2, 3, 4, 5, 6, 7, 8]

//     let name = "Ilya";

// alert( `hello ${1}` ); 

// alert( `hello ${"name"}` ); 

//     alert(`hello ${name}`);
    
    //     console.log()
    
    // let name,
    //     admin;
    // name = "Jonn";
    // admin = name;

    // console.log(admin);

    // Название нашей планеты:
// let ourPlanetName = "Земля";
// (Название ourPlanetName ясно описывает содержимое).
// Имя текущего посетителя:
// let currentUserName = "Иван";
// (Имя currentUserName или просто userName четко указывает, что там хранится имя пользователя).

    // Создайте страницу, которая спрашивает имя у пользователя и выводит его.
    // let name = prompt("Сколько тебе лет?", "");
    // alert(name);


    return <nav className={`${styles.navigation} container`}>
        <div className="logo">
            <img src="/images/logo.webp" alt="do some coding logo" />
        </div>

        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>

        </ul>
    </nav>
};

export default Navigation;
