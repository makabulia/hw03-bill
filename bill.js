// მეგობრებს შორის გადასახდელი თანხის გაყოფა

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

const isEven = friends % 2 === 0;
const canPay = wallet >= share && bill > 0;

console.log(share);
console.log(leftover);
console.log(isEven);
console.log(canPay);

console.log(Number("ten"));
// გამოიტანს NaN-ს, რადგან "ten" რიცხვად ვერ გარდაიქმნება.