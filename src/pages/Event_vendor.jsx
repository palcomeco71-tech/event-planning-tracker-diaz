import React, { useState, useEffect } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import Event_vendorTable from "../components/Event_vendorTable";
import axios from "axios";

const Event_vendor = () => {
  const [eventVendors, setEventVendors] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3005/Event_Vendor")
      .then((response) => {
        console.log(response.data);
        setEventVendors(response.data);
      })
      .catch((error) => {
        console.error("Error fetching event vendor data:", error);
      });
  }, []);

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Event Vendor</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h3>List of Event Vendors</h3>
      </div>

      <Row className="mb-3">
        <Col>
          <Button variant="primary">
            Add Event Vendor
          </Button>
        </Col>
      </Row>

      <Event_vendorTable data={eventVendors} />
    </div>
  );
};

export default Event_vendor;
