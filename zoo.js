// ДЗ 5 · Зоопарк 🦁
console.log('Старт! Файл подключён ✅');

// Шаги 1–8: классы пишите здесь

//Шаги 1–3

class Animal {
    constructor(name,age) {
        if(!name || String(name).trim() === '') {
            throw new Error('Imya ne mojet bit pustim.       Try Again!');
        }
        if(age < 0) {
            throw new Error('Vozrast mense 0 ne mojet bit.    Try Again!');
        }
        this.name = name;
        this.age = age;
    }

    info() {
        return `${this.name} (${this.age})`;
    }

    voice() {
        return '...';
    }

    speak() {
        return `${this.name}: ${this.voice()}`;
    }
}

class Cat extends Animal {
    voice() {
        return 'Meow';
    }
}

class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, age);
        this.breed = breed;
    }

    voice() {
        return 'Qavv';
    }

    info() {
        return `${super.info()} [${this.breed}]`;
    }
}

//Шаги 4-6

class Parrot extends Animal {
    constructor(name, age, word) {
        super(name, age);
        this.word = word;
    }

    voice() {
        return `${this.word}! ${this.word}!`;
    }
}

//Шаги 7-8

class ZooError extends Error {
    constructor(message, name = 'ZooError') {
        super(message);
        this.name = name;
    }
}


class Zoo {
    #animals = [];

    add(animal) {
        if(!(animal instanceof Animal)) {
            throw new ZooError('Eto ne jivotnoye!');
        }
        if(this.#animals.some((a) => a.name === animal.name)) {
            throw new ZooError(`${animal.name} uje v Zoo parke!`);
        }
        this.#animals.push(animal);
        return `${animal.name} dobavlen v Zoo park!`;
    }

    get size() {
        return this.#animals.length;
    }

    oldest() {
        return this.#animals.reduce((max, a) => (max === null || a.age > max.age ? a : max), null);
    }
}

// ✅ Проверка базового (шаги 1–3): уберите // и запустите
const cat = new Cat('Барсик', 3);
const dog = new Dog('Рекс', 5, 'овчарка');
console.log(cat.info(), '|', dog.info());
console.log(cat.speak());
console.log(dog.speak());
console.log(dog instanceof Animal);

// ✅ Проверка среднего (шаги 4–6)
const kesha = new Parrot('Кеша', 2, 'Привет');
const zoo = [cat, dog, kesha];
for (const a of zoo) console.log(a.speak());
try {
  new Cat('', 1);
} catch (e) {
  console.log('❌', e.message);
} finally {
  console.log('Проверка завершена');
}

// ✅ Проверка продвинутого (шаги 7–8)
const park = new Zoo();
console.log(park.add(cat));
console.log(park.add(dog));
for (const x of [cat, { name: 'Робот' }]) {
  try {
    console.log(park.add(x));
  } catch (e) {
    console.log(`⚠️ ${e.name}: ${e.message}`);
  }
}
console.log('Животных:', park.size, '| старший:', park.oldest().name);
console.log(Object.getPrototypeOf(Cat.prototype) === Animal.prototype);
