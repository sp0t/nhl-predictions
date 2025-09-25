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
import { getSeason } from "../graphql/queries";
import { updateSeason } from "../graphql/mutations";
const client = generateClient();
export default function SeasonUpdateForm(props) {
  const {
    id: idProp,
    season: seasonModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    nhlID: "",
  };
  const [nhlID, setNhlID] = React.useState(initialValues.nhlID);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = seasonRecord
      ? { ...initialValues, ...seasonRecord }
      : initialValues;
    setNhlID(cleanValues.nhlID);
    setErrors({});
  };
  const [seasonRecord, setSeasonRecord] = React.useState(seasonModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getSeason.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getSeason
        : seasonModelProp;
      setSeasonRecord(record);
    };
    queryData();
  }, [idProp, seasonModelProp]);
  React.useEffect(resetStateValues, [seasonRecord]);
  const validations = {
    nhlID: [{ type: "Required" }],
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
          nhlID,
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
            query: updateSeason.replaceAll("__typename", ""),
            variables: {
              input: {
                id: seasonRecord.id,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "SeasonUpdateForm")}
      {...rest}
    >
      <TextField
        label="Nhl id"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={nhlID}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              nhlID: value,
            };
            const result = onChange(modelFields);
            value = result?.nhlID ?? value;
          }
          if (errors.nhlID?.hasError) {
            runValidationTasks("nhlID", value);
          }
          setNhlID(value);
        }}
        onBlur={() => runValidationTasks("nhlID", nhlID)}
        errorMessage={errors.nhlID?.errorMessage}
        hasError={errors.nhlID?.hasError}
        {...getOverrideProps(overrides, "nhlID")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(idProp || seasonModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(idProp || seasonModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
