import {
    Button, Form, FormControl, FormGroup,
    FormLabel,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    ModalTitle
} from "react-bootstrap";
import {url} from "../App.tsx";
import {useState} from "react";

export default function TaskForm({showModal = false, handleCloseModal = false, handleToast = {status: '', message: ''}}) {

    const [validated, setValidated] = useState(false);

    const createTask = (event: HTMLFormElement) => {
        event.preventDefault();

        const form = event.currentTarget;
        const title = form.title.value;
        const description = form.description.value;

        if (title.toString().trimStart() === '') {
            event.stopPropagation();
            setValidated(true);
            return;
        }

        fetch(url + '/tasks', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                description: description
            })
        }).then(async res => {
            const message = await res.text();
            if (!res.ok) {
                handleToast({status: 'Danger', message: message});
            } else {
                setValidated(false);
                handleCloseModal(true);
                handleToast({status: 'Success', message: message});
            }
        })

    }

    return (
        <Modal show={showModal} onHide={() => {
            setValidated(false);
            handleCloseModal(false);
        }}>
            <ModalHeader closeButton={true}>
                <ModalTitle>Task Form</ModalTitle>
            </ModalHeader>
            <ModalBody>
                <Form noValidate validated={validated} id={'task-form'} onSubmit={createTask}>
                    <FormGroup controlId="title">
                        <FormLabel>Title <span className={'text-danger'}>*</span></FormLabel>
                        <FormControl autoFocus={true} type={'text'} name={'title'} aria-label={'Task title'} required={true} pattern={' aA 1\\.!'} onChange={() => setValidated(false)} />
                        <Form.Control.Feedback type={'invalid'}>Title cannot be empty</Form.Control.Feedback>
                    </FormGroup>
                    <FormGroup controlId="description">
                        <FormLabel>Description</FormLabel>
                        <FormControl as={'textarea'} rows={5} aria-label={'Task description'}  name={'description'}/>
                    </FormGroup>
                </Form>
            </ModalBody>
            <ModalFooter>
                <Button onClick={() => handleCloseModal(false)}>Close</Button>
                <Button form={'task-form'} variant={"primary"} type={"submit"} onSubmit={createTask}>Save</Button>
            </ModalFooter>
        </Modal>
    )
}