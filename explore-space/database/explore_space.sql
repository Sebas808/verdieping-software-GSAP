CREATE DATABASE IF NOT EXISTS explore_space;

USE explore_space;

CREATE TABLE IF NOT EXISTS planets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    distance VARCHAR(100) NOT NULL,
    type VARCHAR(100) NOT NULL,
    color VARCHAR(50) NOT NULL
);

INSERT INTO planets
(name, description, distance, type, color)
VALUES

(
    'Mercurius',
    'Mercurius is de kleinste planeet van ons zonnestelsel en staat het dichtst bij de zon.',
    '57,9 miljoen km van de zon',
    'Rotsplaneet',
    '#8c8c8c'
),

(
    'Venus',
    'Venus is een hete planeet met een dikke atmosfeer. De planeet lijkt qua grootte op de aarde.',
    '108,2 miljoen km van de zon',
    'Rotsplaneet',
    '#d69b52'
),

(
    'Aarde',
    'De aarde is onze thuisplaneet en de enige planeet waarvan we weten dat er leven voorkomt.',
    '149,6 miljoen km van de zon',
    'Rotsplaneet',
    '#3b82f6'
),

(
    'Mars',
    'Mars staat bekend als de rode planeet vanwege het ijzeroxide op het oppervlak.',
    '227,9 miljoen km van de zon',
    'Rotsplaneet',
    '#c14432'
),

(
    'Jupiter',
    'Jupiter is de grootste planeet van ons zonnestelsel en bestaat voornamelijk uit gas.',
    '778,5 miljoen km van de zon',
    'Gasreus',
    '#c99165'
),

(
    'Saturnus',
    'Saturnus is vooral bekend vanwege zijn indrukwekkende ringen.',
    '1,43 miljard km van de zon',
    'Gasreus',
    '#d9bd82'
);