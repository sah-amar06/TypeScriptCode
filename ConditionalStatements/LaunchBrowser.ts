

function browesrLaunch( browserName : string){
    
    if(browserName === "chrome"){
        console.log("Launching Chrome browser")
    }else if(browserName==="Safari"){
        console.log("Launching Safari Browser")
    }else if(browserName==="Edge"){
        console.log("Launching Edge Browser")
    }else{
        console.log("Please select the right browser")
    }
}


browesrLaunch("chrome")


function browesrLaunchUsingSwitch(browserName : string):string{


    switch(browserName.toLowerCase()){
        case "chrome":  return browserName

        case "Edge" : return browserName

        case "Safari" : return browserName

        default : 
            return "Please enter the right browser name"
    }
}


  console.log( browesrLaunchUsingSwitch("Chrome1"))


  function browserLaunchFramework(browserName : string) : string{

        if(!browserName) 
            return "Browser name is required";

        switch(browserName.toLowerCase()){
            case "chrome" :
                return "Launching Chrome Browser"
            case "edge" : 
                return "Launching Edge Browser"
            case "safari" :
                return "Launching Sarafi Browser"
            default :
                throw new Error ( "Browser not supported")
        }
  }

  try {
    console.log(browserLaunchFramework("Test"))
  }catch(error){
    if(error instanceof Error)
    console.error(error.message)
  }
  