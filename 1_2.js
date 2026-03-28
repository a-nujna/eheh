// Write a JavaScript program to create a sales register machine that can manage a 
// shopping cart. The program should be able to add items to the cart, compute the 
// total price, calculate discounts, and accept payments in INR. The available 
// merchandise includes four items: Phone – ₹10,000, Smart TV – ₹15,000, Laptop – 
// ₹40,000, and Gaming Console – ₹20,000. A 10% discount should be applied when 
// the total purchase price exceeds ₹20,000. Implement methods named 
// displayMerchandise(), addItemToCart(), computeTotalPrice(), and acceptPayment() 
// to meet the following requirements.  
// a) The displayMerchandise() method shoul take an appropriate merchandise list 
// and display the items available for sale.  
// b) The addItemToCart() method should take the name of an item as a parameter. If 
// the item is available in the merchandise, it should be added to the shopping cart. If 
// the item is not available, the method should display an appropriate message 
// indicating that the item is not in stock. 
// c) The computeTotalPrice() method should iterate over the items in the shopping 
// cart, calculate the total price for all items, and apply a 10% discount if the total 
// price exceeds ₹20,000. Finally, it should display the total amount to be paid by the 
// customer. 
// d) The acceptPayment() method should accept the payment from the customer. If 
// the amount paid by the customer is equal to or greater than the total price, then 
// display the amount of change to be given back and thank the customer for the 
// purchase. If the amount paid by the customer is less than the total price, display a 
// message indicating that the customer does not have enough money to purchase the 
// items. 


class sales_register {
    constructor(){
        this.cart = [];
        this.totalPrice = 0;

        this.merchandise = {
            "Phone":20000,
            "Smart Tv": 15000,
            "Laptop": 40000,
            "Gaming Console":20000
        };

    }

    // a) displayMerchandise
    displayMerchandise(){
        for(let item in this.merchandise){
            console.log(`${item}: ${this.merchandise[item]}`);
        }
    }

    // b) addItemtoCart
    addItemtoCart(item){
        if (this.merchandise[item]){
            this.cart.push(item);
            console.log("Item added to cart!");
        }
        else{
            console.log("Item out of stock");
        }

    }

    // c) computeTotalPrice
    computeTotalPrice(){
        let total = 0;
        for(let item in this.merchandise){
            total+=this.merchandise[item];
        }
        if (total>20000){
            let discount = total*0.1;
            total = total-discount;
        }
        this.totalPrice=total;
    }

    // d) acceptPayment
    acceptPayment(payment){
        if (this.totalPrice<=payment){
            this.totalPrice= this.totalPrice-payment;
            console.log("Payment successful");
            console.log("Payment done",payment);
            console.log("Change to be returned",this.totalPrice);
        }
        else{
            console.log("insuffcient payment to process items in cart");
        }
    }


}

let c1 = new sales_register()
c1.addItemtoCart("Phone");
c1.addItemtoCart("Smart Tv");
c1.computeTotalPrice();
c1.acceptPayment(100);