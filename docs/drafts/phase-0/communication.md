---
title: "How computers communicate"
category: "Computing Fundamentals"
difficulty: "beginner"
updatedAt: "2026-12-09"
order: 4
---

# How computers communicate

When you open a website, your browser doesn't automatically contain every page on the internet. It usually asks another program for information.

**By the end:** explain a client, a server, a request and a response, and why a local development server must be running.

## The internet and the web are not identical

A network connects devices so they can exchange data. The internet is a network of interconnected networks. The web is one system of linked resources that commonly uses HTTP or HTTPS over networks. Other internet services also exist.

```text
Browser (client) --- HTTP request ---> Server program
Browser (client) <-- HTTP response --- Server program
```

The client requests information. The server receives a request and sends a response when it can. A server is a role a program performs; it may run on a remote machine or your own computer. A client can also be a program other than a browser.

## Read an address

Example: `https://example.com/notes`

- `https` describes the scheme (HTTP over an encrypted connection).
- `example.com` is the host name.
- `/notes` is the path that identifies a requested resource.

The example is illustrative; it does not promise that a notes page exists at that address. In a real visit, DNS normally helps resolve a host name to an IP address. HTTP communicates requests and responses; you will learn more about this in web development.

## Your own computer can be a server

`http://localhost:3000` points to a local address and a port (3000). A port is like a numbered endpoint at which a program may listen. It is not a folder. Localhost usually refers to the current computer or network environment, so it is not a public website address.

| State | What a browser request might do |
| --- | --- |
| Server listening on port 3000 | Receive a response, such as a successful page |
| No program listening there | Fail to connect |
| Server running but resource missing | Receive an HTTP response such as 404 Not Found |

A connection failure and an HTTP error response are different problems. In the latter case the server was reachable and responded. When using WSL, containers, or remote environments, forwarding and networking can affect which environment an address reaches; we will introduce the actual setup later.

## Try it

Draw the browser and the server as two boxes. Use arrows for the request and response. Predict what happens if the server is stopped. Do not install or start a server yet. Later, the first project will give you a real server to run.

## Quick check

A browser gets an HTTP 404 response. Did it necessarily fail to connect?

**Answer:** no. It received a response; the resource was not found or the server chose to report it that way. A failed connection may never receive an HTTP status at all.

## References & Further Reading

- [MDN — How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [MDN — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- [Code.org — How the Internet Works](https://code.org/en-US/resources/videos)

## Next

[Computing Fundamentals checkpoint](/tutorials/computing-fundamentals/checkpoint)
