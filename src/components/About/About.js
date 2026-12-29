import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";
import { useLang } from "../../i18n";

function About() {
  const { t } = useLang();
  return (
    <Container fluid className="about-section">
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={8}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              {t({ fr: "Qui je suis", en: "Who I am" })}
            </h1>
            <Aboutcard />
          </Col>
        </Row>
        <h1 className="project-heading">
          {t({ fr: "Ce que j'utilise", en: "What I use" })}
        </h1>

        <Techstack />

        <h1 className="project-heading">
          {t({ fr: "Outils", en: "Tools" })}
        </h1>
        <Toolstack />

      </Container>
    </Container>
  );
}

export default About;
