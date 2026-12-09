import {Button, Pagination, Spinner, Table, Toast, ToastBody, ToastContainer, ToastHeader} from "react-bootstrap";
import {useEffect, useMemo, useState} from "react";
import {url} from "../App.tsx";
import TaskForm from "./TaskForm.tsx";

interface Task {
    id: number;
    title: string;
    description: string;
}

export default function TaskList() {

    const [tasks, setTasks] = useState([] as Task[]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(0);
    const limit = 10;

    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState<boolean>(false);
    const [showToast, setShowToast] = useState(false);
    const [toastStatus, setToastStatus] = useState<string>('');
    const [toastMessage, setToastMessage] = useState<string>('');
    const [pages, setPages] = useState<number>(0);

    const items = useMemo(() => {
        const pageNumbers = [];
        for (let number = 0; number < pages; number++) {
            pageNumbers.push(
                <Pagination.Item key={number} active={number === page} onClick={() => setPage(number)}>
                    {number + 1}
                </Pagination.Item>,
            );
        }
        return pageNumbers;
    }, [page, pages]);


    const handleToast = (status:string, message:string) => {
        setShowToast(true);
        setToastStatus(status);
        setToastMessage(message);
    }

    useEffect(() => {
        fetch(url + '/tasks?page=' + page + '&limit=' + limit, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
        }).then(res => res.json())
        .then(data => {
            if (data.data) {
                setLoading(false);
                setPages(data.pages);
                setTasks(data.data)
                setTotal(data.total)
            } else {
                handleToast('Danger', data.message);
            }
        }).catch(() => {
            handleToast('Danger', 'An error occurred');
        })
    }, [loading, page])

    const handleCloseModal = (fetch: boolean) => {
        setShowModal(false);
        if (fetch) {
            setLoading(true);
        }
    }

    return (
        <div className="container">
            <ToastContainer className="p-3" position='top-center' tabIndex={-2}>
                <Toast autohide={true} delay={3000} show={showToast} bg={toastStatus.toLowerCase()} onClose={() => {setShowToast(false)}} >
                    <ToastHeader>
                        <strong className={'me-auto'}>{toastStatus}</strong>
                    </ToastHeader>
                    <ToastBody className={'text-white'}>{toastMessage}</ToastBody>
                </Toast>
            </ToastContainer>
            <TaskForm showModal={showModal} handleCloseModal={handleCloseModal} handleToast={({status, message}) => handleToast(status, message)} />
            <div className={'d-flex align-items-center justify-content-between py-3'}>
                <h3>Tasks list</h3>
                <Button variant={"primary"} onClick={() => setShowModal(true)}>Create Task</Button>
            </div>
            <div className={'table-div'}>
                {!loading ?
                    <Table className={'table table-striped table-borderless table-hover mb-0'}>
                        <thead>
                        <tr>
                            <th style={{width: '10%'}}>#</th>
                            <th style={{width: '30%'}}>Title</th>
                            <th>Description</th>
                        </tr>
                        </thead>
                        <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id}>
                                <td>{task.id}</td>
                                <td>{task.title}</td>
                                <td>
                                    <div style={{maxHeight: '100px', overflow: 'auto'}}>
                                        {task.description}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </Table>
                :
                    <div className={'h-100 d-flex align-items-center justify-content-center'}>
                        <Spinner style={{height: '10em', width: '10em'}} animation="border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </Spinner>
                    </div>
                }
            </div>
            <div className={'bg-body border-top d-flex align-items-center justify-content-between p-3 pb-0'}>
                <p>{(page * limit) + 1} - {(page + 1) * limit} of {total}</p>
                <Pagination>
                    {items}
                </Pagination>
            </div>
        </div>
    )
}