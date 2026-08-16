import React, { Component } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import './HomePage.scss';
import CrudServices from '../Services/CrudServices';

const crud = new CrudServices();

export default class HomePage extends Component {
  constructor() {
    super();

    this.state = {
      id: '',
      username: '',
      age: '',
      DataRecord: [],
      UpdateFlag: false
    };
  }

  componentDidMount() {
    this.GetRecord();
  }

  GetRecord = () => {
    crud
      .GetRecord()
      .then((response) => {
        console.log(response.data);

        this.setState({
          DataRecord: response.data.readRecordData || []
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  handleChange = (e) => {
    const { name, value } = e.target;

    this.setState({
      [name]: value
    });
  };

  handleClick = () => {
    const { id, username, age, UpdateFlag } = this.state;

    if (!username || !age) {
      alert('Please fill all fields');
      return;
    }

    const data = {
      Id: id,
      Name: username,
      Age: Number(age)
    };

    if (UpdateFlag) {
      crud
        .UpdateRecord(data)
        .then((response) => {
          console.log(response.data);

          this.GetRecord();

          this.setState({
            id: '',
            username: '',
            age: '',
            UpdateFlag: false
          });

          alert('Record Updated Successfully');
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      crud
        .CreateRecord(data)
        .then((response) => {
          console.log(response.data);

          this.GetRecord();

          this.setState({
            username: '',
            age: ''
          });

          alert('Record Added Successfully');
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  handleUpdate = (item) => {
    this.setState({
      id: item.id,
      username: item.name,
      age: item.age,
      UpdateFlag: true
    });
  };

  handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) {
      return;
    }

    crud
      .DeleteRecord(id)
      .then((response) => {
        console.log(response.data);

        this.GetRecord();

        alert('Record Deleted Successfully');

        this.setState({
          id: '',
          username: '',
          age: '',
          UpdateFlag: false
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  render() {
    const { username, age, DataRecord, UpdateFlag } = this.state;

    return (
      <div className="MainContainer">
        <div className="SubContainer">

          <div className="Box1">

            <div className="InputField">
              <TextField
                fullWidth
                label="Name"
                name="username"
                size="small"
                value={username}
                onChange={this.handleChange}
              />
            </div>

            <div className="FlexField">
              <TextField
                fullWidth
                label="Age"
                name="age"
                size="small"
                value={age}
                onChange={this.handleChange}
              />
            </div>

            <div className="FlexButton">
              <Button
                variant="contained"
                color="secondary"
                onClick={this.handleClick}
                startIcon={UpdateFlag ? <EditIcon /> : <AddIcon />}
              >
                {UpdateFlag ? 'UPDATE' : 'ADD'}
              </Button>
            </div>

          </div>

          <div className="Box2">

            {DataRecord.length > 0 ? (
              DataRecord.map((item) => (
                <div className="data-flex" key={item.id}>

                  <div className="UserId">
                    ID : {item.id}
                  </div>

                  <div className="UserName">
                    Name : {item.name}
                  </div>

                  <div className="Age">
                    Age : {item.age}
                  </div>

                  <div className="Update">
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => this.handleUpdate(item)}
                    >
                      <EditIcon />
                    </Button>
                  </div>

                  <div className="Delete">
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => this.handleDelete(item.id)}
                    >
                      <DeleteIcon />
                    </Button>
                  </div>

                </div>
              ))
            ) : (
              <p>No records found</p>
            )}

          </div>

        </div>
      </div>
    );
  }
}