import React, { useState } from "react";
import {
  Card,
  Image,
  Tooltip,
  Text,
  Badge,
  Button,
  Group,
  useModalsStack,
  Modal,
} from "@mantine/core";
import { animals } from "./data/AnimalData";
import "./app.css";
import { useDispatch, useSelector } from "react-redux";
import { increment } from "./slices/counterSlice";

export default function App() {
  const stack = useModalsStack(["delete-page"]);
  const [Deletedata, setDeleteData] = useState(null);
  const { animals } = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  return (
    <div className="mr-auto ml-auto max-w-[1380px] ">
      <div>
        <Modal.Stack>
          <Modal {...stack.register("delete-page")} title="Delete this Animal?">
            Are you sure you want to delete this Animal?
            <Group mt="lg" justify="flex-end">
              <Button onClick={stack.closeAll} variant="default">
                Cancel
              </Button>
              <Button
                onClick={() => {
                  stack.closeAll();
                  dispatch(increment(Deletedata));
                }}
                color="red">
                Delete
              </Button>
            </Group>
          </Modal>
        </Modal.Stack>
      </div>
      <header>
        <Button color="red" component="a" href="#" mt="md" radius="md">
          +Add
        </Button>
      </header>
      <div className="grid grid-cols-1 gap-5 p-5  2xl:grid-cols-4 sm:grid-cols-2 md:grid-cols-3">
        {animals.map((el) => {
          return (
            <Card key={el.id} shadow="sm" padding="lg" radius="md" withBorder>
              <Group justify="space-between" mt="md" mb="xs">
                <Text size="40px" fw={600}>
                  {el.name}
                </Text>
                <Badge color="red">{el.category}</Badge>
              </Group>
              <Text fw={500} size="sm" c="black">
                Yashash Joyi: <span className="el"> {el.habitat}</span>
              </Text>
              <Text fw={500} size="sm" c="black">
                Tarif: <span className="el"> {el.description}</span>
              </Text>

              <div className="CRUD">
                <Tooltip label="More Info">
                  <Button
                    color="gray"
                    component="a"
                    href="#"
                    fullWidth
                    mt="md"
                    radius="md">
                    <svg
                      pointerEvents="none"
                      color="white"
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M7.49991 0.876892C3.84222 0.876892 0.877075 3.84204 0.877075 7.49972C0.877075 11.1574 3.84222 14.1226 7.49991 14.1226C11.1576 14.1226 14.1227 11.1574 14.1227 7.49972C14.1227 3.84204 11.1576 0.876892 7.49991 0.876892ZM1.82707 7.49972C1.82707 4.36671 4.36689 1.82689 7.49991 1.82689C10.6329 1.82689 13.1727 4.36671 13.1727 7.49972C13.1727 10.6327 10.6329 13.1726 7.49991 13.1726C4.36689 13.1726 1.82707 10.6327 1.82707 7.49972ZM8.24992 4.49999C8.24992 4.9142 7.91413 5.24999 7.49992 5.24999C7.08571 5.24999 6.74992 4.9142 6.74992 4.49999C6.74992 4.08577 7.08571 3.74999 7.49992 3.74999C7.91413 3.74999 8.24992 4.08577 8.24992 4.49999ZM6.00003 5.99999H6.50003H7.50003C7.77618 5.99999 8.00003 6.22384 8.00003 6.49999V9.99999H8.50003H9.00003V11H8.50003H7.50003H6.50003H6.00003V9.99999H6.50003H7.00003V6.99999H6.50003H6.00003V5.99999Z"
                        fill="currentColor"
                        fillRule="evenodd"
                        clipRule="evenodd"></path>
                    </svg>
                  </Button>
                </Tooltip>
                <Tooltip label="DELETE">
                  <Button
                    onClick={() => {
                      stack.open("delete-page");
                      setDeleteData(el.id);
                      console.log(el.id);
                    }}
                    color="red"
                    fullWidth
                    mt="md"
                    radius="md">
                    <svg
                      pointerEvents="none"
                      color="white"
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5.5 1C5.22386 1 5 1.22386 5 1.5C5 1.77614 5.22386 2 5.5 2H9.5C9.77614 2 10 1.77614 10 1.5C10 1.22386 9.77614 1 9.5 1H5.5ZM3 3.5C3 3.22386 3.22386 3 3.5 3H5H10H11.5C11.7761 3 12 3.22386 12 3.5C12 3.77614 11.7761 4 11.5 4H11V12C11 12.5523 10.5523 13 10 13H5C4.44772 13 4 12.5523 4 12V4L3.5 4C3.22386 4 3 3.77614 3 3.5ZM5 4H10V12H5V4Z"
                        fill="currentColor"
                        fillRule="evenodd"
                        clipRule="evenodd"></path>
                    </svg>
                  </Button>
                </Tooltip>

                <Tooltip label="Edit">
                  <Button color="green" fullWidth mt="md" radius="md">
                    <svg
                      pointerEvents="none"
                      color="white"
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1.90321 7.29677C1.90321 10.341 4.11041 12.4147 6.58893 12.8439C6.87255 12.893 7.06266 13.1627 7.01355 13.4464C6.96444 13.73 6.69471 13.9201 6.41109 13.871C3.49942 13.3668 0.86084 10.9127 0.86084 7.29677C0.860839 5.76009 1.55996 4.55245 2.37639 3.63377C2.96124 2.97568 3.63034 2.44135 4.16846 2.03202L2.53205 2.03202C2.25591 2.03202 2.03205 1.80816 2.03205 1.53202C2.03205 1.25588 2.25591 1.03202 2.53205 1.03202L5.53205 1.03202C5.80819 1.03202 6.03205 1.25588 6.03205 1.53202L6.03205 4.53202C6.03205 4.80816 5.80819 5.03202 5.53205 5.03202C5.25591 5.03202 5.03205 4.80816 5.03205 4.53202L5.03205 2.68645L5.03054 2.68759L5.03045 2.68766L5.03044 2.68767L5.03043 2.68767C4.45896 3.11868 3.76059 3.64538 3.15554 4.3262C2.44102 5.13021 1.90321 6.10154 1.90321 7.29677ZM13.0109 7.70321C13.0109 4.69115 10.8505 2.6296 8.40384 2.17029C8.12093 2.11718 7.93465 1.84479 7.98776 1.56188C8.04087 1.27898 8.31326 1.0927 8.59616 1.14581C11.4704 1.68541 14.0532 4.12605 14.0532 7.70321C14.0532 9.23988 13.3541 10.4475 12.5377 11.3662C11.9528 12.0243 11.2837 12.5586 10.7456 12.968L12.3821 12.968C12.6582 12.968 12.8821 13.1918 12.8821 13.468C12.8821 13.7441 12.6582 13.968 12.3821 13.968L9.38205 13.968C9.10591 13.968 8.88205 13.7441 8.88205 13.468L8.88205 10.468C8.88205 10.1918 9.10591 9.96796 9.38205 9.96796C9.65819 9.96796 9.88205 10.1918 9.88205 10.468L9.88205 12.3135L9.88362 12.3123C10.4551 11.8813 11.1535 11.3546 11.7585 10.6738C12.4731 9.86976 13.0109 8.89844 13.0109 7.70321Z"
                        fill="currentColor"
                        fillRule="evenodd"
                        clipRule="evenodd"></path>
                    </svg>
                  </Button>
                </Tooltip>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
