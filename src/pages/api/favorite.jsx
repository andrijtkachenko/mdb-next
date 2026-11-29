import { Header } from "@/components/Header"
import { Container } from "@/components/Container"
import styled from "@emotion/styled"
import { MovieCard } from "@/components/MovieCard"


export default function Favorite() {
    return (
        <>
        <Header/>
        <main>
            <Container>
                <h1>Улюблені фільми</h1>
            </Container>
        </main>
        </>
    )
}