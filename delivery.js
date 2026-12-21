// ითვლის მიტანის თანხას. მიტანა უფასოა წევრებისთვის ან შეკვეთაზე, რომელიც 50 ლარზე მეტია. 
// სხვა შემთხვევაში ეღირება 3 ლარი და + 0.5 ლარი 1 კილომეტრზე.
const orderTotal = 20;
const distanceKm = 10;
const isMember = false;

const deliveryFee = 3 + distanceKm * 0.5;
let finalFee;
if (isMember || orderTotal >= 50) {
  finalFee = 0;
} else {
  finalFee = deliveryFee;
}

console.log(`შეკვეთის ჯამი: ${orderTotal} ლარი. მიტანის საფასური: ${finalFee} ლარი.`);
console.log(deliveryFee);