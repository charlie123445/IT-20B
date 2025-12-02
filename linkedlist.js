class node{
    constructor(value){
        this.value=value;
        this.next=null;
    }
}

class LinkedList{
    constructor(){
        this.head=null; 
    }

    insert_at_beginning(){
        const node = new node(element);
        node.next=this.head;
        this.head=node;
    }

    traverse(){
        let current=this.head;
        let output="";

        while(current){
            output+=current.value+" ";
            current=current.next;
        }
        return output;
    }
    insert_at_end(element){
        const node = new node(element);

        if(!this.head){
            this.head=node;
            return;
        }
        let current=this.head;
         
        while(current.next){
            current=current.next;
        }
        current.next=node;
    }
    
    insert_after (target, element){
        let current=this.head;

        while(current){
            if(current.value===target){
                const node =new node(element);
                node.next=current.next;
                current.next=node;
                return;
            }
            current=current.next;

        }

        console.log("Target node not found");
    }

    search(element){
        let current=this.head;

        while(current){
            if(current.value===element){
                return current;
                current=current.next;
            }
            return "Element not found";

        }
    }
}  

let list1=new LinkedList();
list1.insert_at_end(4);
list1.insert_at_end(2);
list1.insert_at_end(3);
console.log(list1.traverse()); 
list1.insert_after(4,17); 
console.log(list1.traverse());
console.log(list1.search(4)); 