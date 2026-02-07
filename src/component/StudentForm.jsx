import "tailwindcss";

import { useState } from "react"

export default function StudentForm () {
    console.log("Student form")
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState(""); 
    const [age, setAge] = useState(""); 
    const [course, setCourse] = useState(""); 
    const [gender, setGender] = useState(""); 
    const [terms, setTerms] = useState(""); 

    function handlesubmit (e) {
        e.preventDefault();

        if (name == '' || email == '' || age == '') {
            return alert('Field cannot be empty')
        }
        else if (!email.includes('@')) {
            return alert('Email must include the @ symbol')
        }
        else if (email.length < 3) {
            return alert('Email must have atleast three characters.')
        }
        else if (age < 18) {
            return alert('You must be 18 years or above!')
        }

        alert ('Your details have been submitted successfully.')
    }

    return (
        <div className="userForm h-[40%] w-[30%]">
            <p>Fill in this form</p>

            <p>{name}</p>
            <p>{email}</p>
            <p>{age}</p>
            <p>{course}</p>
            <p>{gender}</p>
            <p>{terms}</p>

            <form action="submit">

            <input type="text" placeholder="Full Name" className="" onChange={(e)=> setName(e.target.value)} required/> <br /> <br />

            <input type="email" placeholder="Email" className="" onChange={(e)=>setEmail(e.target.value)} required/> <br /> <br />

            <input type="number" placeholder="Age" className="" onChange={(e)=>setAge(e.target.value)} required/> <br /> <br />

            <label value ="" placeholder="Course" className="" onChange={(e)=>setCourse(e.target.value)} required>
                <select name="" id="">
                    <option value="">Select course</option>
                    <option value="walking">Walking</option>
                    <option value="eating">Eating</option>
                    <option value="sleeping">Sleeping</option>
                </select>
            </label> <br /> <br />

            <p>Select your gender</p>

            <input type="radio"  className="" value="MALE" onChange={(e)=> setGender(e.target.gender)} required/>
            <input type="radio"  className="" value="FEMALE" onChange={(e)=> setGender(e.target.gender)} required/>
            <br /><br /> 

            <p>Agree to terms and conditions</p>
            <input type="checkbox" className="" onChange={(e)=>setTerms(e.target.value)} required/>
            <br />

            <button onClick={handlesubmit}>Submit</button>
            </form>
        </div>
    )
};