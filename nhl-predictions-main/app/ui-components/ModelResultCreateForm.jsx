/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { createModelResult } from "../graphql/mutations";
const client = generateClient();
export default function ModelResultCreateForm(props) {
  const {
    clearOnSuccess = true,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    modelName: "",
    homeTeamWinChance: "",
  };
  const [modelName, setModelName] = React.useState(initialValues.modelName);
  const [homeTeamWinChance, setHomeTeamWinChance] = React.useState(
    initialValues.homeTeamWinChance
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    setModelName(initialValues.modelName);
    setHomeTeamWinChance(initialValues.homeTeamWinChance);
    setErrors({});
  };
  const validations = {
    modelName: [],
    homeTeamWinChance: [],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          modelName,
          homeTeamWinChance,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await client.graphql({
            query: createModelResult.replaceAll("__typename", ""),
            variables: {
              input: {
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
          if (clearOnSuccess) {
            resetStateValues();
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "ModelResultCreateForm")}
      {...rest}
    >
      <TextField
        label="Model name"
        isRequired={false}
        isReadOnly={false}
        value={modelName}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              modelName: value,
              homeTeamWinChance,
            };
            const result = onChange(modelFields);
            value = result?.modelName ?? value;
          }
          if (errors.modelName?.hasError) {
            runValidationTasks("modelName", value);
          }
          setModelName(value);
        }}
        onBlur={() => runValidationTasks("modelName", modelName)}
        errorMessage={errors.modelName?.errorMessage}
        hasError={errors.modelName?.hasError}
        {...getOverrideProps(overrides, "modelName")}
      ></TextField>
      <TextField
        label="Home team win chance"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={homeTeamWinChance}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              modelName,
              homeTeamWinChance: value,
            };
            const result = onChange(modelFields);
            value = result?.homeTeamWinChance ?? value;
          }
          if (errors.homeTeamWinChance?.hasError) {
            runValidationTasks("homeTeamWinChance", value);
          }
          setHomeTeamWinChance(value);
        }}
        onBlur={() =>
          runValidationTasks("homeTeamWinChance", homeTeamWinChance)
        }
        errorMessage={errors.homeTeamWinChance?.errorMessage}
        hasError={errors.homeTeamWinChance?.hasError}
        {...getOverrideProps(overrides, "homeTeamWinChance")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Clear"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          {...getOverrideProps(overrides, "ClearButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={Object.values(errors).some((e) => e?.hasError)}
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
