const fs= require('fs');
const filePath='./todo.json'

const command=process.argv[2];
const todoVal=process.argv[3];
let index=process.argv[4];
if(command=='delete'){
index=process.argv[3];
}

const getValues=()=>{
    try {
       const dataBuffer= fs.readFileSync(filePath);
       const dataJSON=dataBuffer.toString();
       return JSON.parse(dataJSON);
    } catch (error) {
        return []      
    }
}

const setValues=(allTasks)=>{
    try {
        const dataJSON=JSON.stringify(allTasks)
        fs.writeFileSync(filePath,dataJSON)
    } catch (error) {
        console.error("Error Saving Values:",error) 
    }
}

const displayTodos=(todos)=>{
    todos.map((todo,index)=>(console.log(`${index + 1}- ${todo}`)))
}

if(command==='add'){
    const allTasks=getValues();
    allTasks.push(todoVal)
    setValues(allTasks);
    displayTodos(allTasks)
}else if(command==='list'){
    const allTasks=getValues();
    displayTodos(allTasks)
}else if(command==='edit'){
    const allTasks=getValues();
    if(allTasks.length>=index){
       const arrIndex=index-1
       allTasks[arrIndex]=todoVal;
       setValues(allTasks);
       displayTodos(allTasks)
    }else{
         console.log("Invalid Todo Item")
    }
}else if(command==='delete'){
    const allTasks=getValues();
     if(allTasks.length>=index){
     const arrIndex=index-1
    const filteredtask=allTasks.filter((val)=>(val!==allTasks[arrIndex]))
    setValues(filteredtask);
    displayTodos(filteredtask)
    }else{
        console.log("Invalid Todo Item")
    }
}else{
    console.error("Command not found")
}