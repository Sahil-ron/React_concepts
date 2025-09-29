import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditData = () => {

    const Login = () => {
        let [state, setState] = useState({
            trainer: "",
            subject: "",
            gender: "",
            branch: ""
        })

        let {id} = useParams()


        let { trainer, subject, gender, branch } = state


        useEffect(()=>{

            let data=async ()=>{

                let {magic}= await axios.get(`http://localhost:5000/users/:${id}`)
            }
            data()
        },[id])



        let handleChange = (e) => {

            let { name, value } = e.target


            setState({ ...state, [name]: value })



        }


        let navigate = useNavigate()


        let handleSubmit = async (x) => {
            x.preventDefault()

            try {

                navigate("/data")

                let payload = { trainer, subject, gender, branch }

                let max = await axios.put("http://localhost:5000/users", payload)

            } catch (err) {
                console.log(err);

            }

        }
    }


    return (
        <div>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="">TRAINER NAME:</label>
                <input type="text" name="trainer" onChange={handleChange} />

                <label htmlFor="">SUBJECT:</label>
                <input type="text" name="subject" onChange={handleChange} />


                <label htmlFor="">GENDER:</label>
                MALE <input type="radio" name="gender" value="MALE" onChange={handleChange} />
                FEMALE <input type="radio" name="gender" value="FEMALE" onChange={handleChange} />

                <label htmlFor="">BRANCH:</label>
                <select name="branch" onChange={handleChange}>
                    <option value="">SELECT</option>
                    <option value="BANGLORE">BANGLORE</option>
                    <option value="MYSORE">MYSORE</option>
                    <option value="CHENNAI">CHENNAI</option>
                </select>

                <input type="submit" value="SUBMIT" />
            </form>
        </div>
    )
}

export default EditData