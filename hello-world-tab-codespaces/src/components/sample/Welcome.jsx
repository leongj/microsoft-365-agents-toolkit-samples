import { useState } from "react";
import { TabList, Tab } from "@fluentui/react-components";
import { RotatingPolyhedron } from "../RotatingPolyhedron";
import "./Welcome.css";
import { EditCode } from "./EditCode";
import { Deploy } from "./Deploy";
import { Publish } from "./Publish";
import { AddSSO } from "./AddSSO";
import { useTeams } from "../useTeams";

export function Welcome(props) {
  const { environment } = {
    environment: window.location.hostname === "localhost" ? "local" : "azure",
    ...props,
  };
  const friendlyEnvironmentName =
    {
      local: "local environment",
      azure: "Azure environment",
    }[environment] || "local environment";

  const [selectedValue, setSelectedValue] = useState("local");
  const [teamsState] = useTeams();
  const { context, loading, inTeams } = teamsState;

  const onTabSelect = (event, data) => {
    setSelectedValue(data.value);
  };

  return (
    <div className="welcome page">
      <div className="narrow page-padding">
        <RotatingPolyhedron />
        <p className="center">(floating polyhedron made in Three.js!)</p>
        <br />
        <h1 className="center">Congratulations!</h1>
        <p className="center">
          Your app is running in your <b>{friendlyEnvironmentName}</b>
        </p>

        <div style={{ marginTop: 24 }}>
          <h3>Teams SDK Context</h3>
          {loading === false ? (
            inTeams ? (
              <pre
                style={{
                  background: "#111",
                  color: "#eee",
                  padding: 12,
                  borderRadius: 4,
                  maxHeight: 300,
                  overflow: "auto",
                  fontSize: 12,
                }}
              >
                {JSON.stringify(context, null, 2)}
              </pre>
            ) : (
              <p>Not running inside Microsoft Teams (context unavailable).</p>
            )
          ) : (
            <p>Loading Teams context...</p>
          )}
        </div>

        <div className="tabList">
          <TabList selectedValue={selectedValue} onTabSelect={onTabSelect}>
            <Tab id="Local" value="local">
              1. Build your app locally
            </Tab>
            <Tab id="Azure" value="azure">
              2. Provision and Deploy to the Cloud
            </Tab>
            <Tab id="Publish" value="publish">
              3. Publish to Teams
            </Tab>
          </TabList>
          <div>
            {selectedValue === "local" && (
              <div>
                <EditCode />
                <AddSSO />
              </div>
            )}
            {selectedValue === "azure" && (
              <div>
                <Deploy />
              </div>
            )}
            {selectedValue === "publish" && (
              <div>
                <Publish />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
