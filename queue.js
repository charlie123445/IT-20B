class Queue {


    constructor() {
        this.Data = {};
        this.frontIndex = 0;
        this.rearIndex= 11;

    }

    enqueue(element){
        this.rearIndex++;
        this.Data[this.rearIndex] = element; 
    } 

    traverse(){
        let output="";
        for(let i=this.frontIndex;i<=this.rearIndex;i++){ 
            output+=this.Data[i]+" ";


        }
        return output;

    }  
    
    isEmty(){
        return this.frontIndex > this.rearIndex;

    }

    front(){
        //correction statement
        if(this.is_Empty()) return null;
        return this.Data[this.frontIndex];
    }
    size(){
        return this.rearIndex - this.frontIndex + 1;
    } 
    dequeue(){
        //correction statement
        if(this.is_Empty()) return null;
        
        const value = this.Data[this.frontIndex];
        delete this.Data[this.frontIndex];
        this.frontIndex++;
        return value;
    }    

}
 
//
let queue1 = new Queue();
console.log(queue1.isEmty());
queue1.enqueue(4);
console.log("The corrent queue size is: "+queue1.size());
queue1.enqueue(2);
console.log("The corrent queue size is: "+queue1.size());
queue1.enqueue(3);
console.log("The corrent queue size is: "+queue1.size());
console.log(queue1.dequeue()+" has been dequeued, the new front is: "+queue1.front());
console.log(queue1.dequeue()+" has been dequeued, the new front is: "+queue1.front());






