class BkashAcc{
    accNo:number;
    name:string;
    private pin:number;
    private balance:number;

    constructor(accNo:number,name:string,pin:number,balance:number){
        this.accNo = accNo;
        this.name = name;
        this.pin = pin;
        this.balance = balance;
    }
    getAmount(pin:number){
        if(this.pin === pin){
            return `current balance is ${this.balance}`
        }
        return "Wrong Pin"
    }
    deposit(amount:number):string{
        this.balance +=amount
        return `deposit ${amount} taka successfull!`
    }
    withdraw(amount:number):string{
        if(this.balance<amount){
            return "Insuficient balance"
        }
        else{
            this.balance -= amount
            return `withdrawn ${amount} successful`
        }
    }


}

const sabbir = new BkashAcc(121,"sabbir",32321,3500)
console.log(sabbir.getAmount(32321))
console.log(sabbir.deposit(1000))
console.log(sabbir.getAmount(32321))
console.log(sabbir.withdraw(500))
console.log(sabbir.getAmount(32321))

