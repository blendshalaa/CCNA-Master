export const lessonContent: Record<string, string> = {
    "l-1": `
# Introduction to Networking

Welcome to the world of networking! In this lesson, we will cover the fundamental concepts that form the backbone of the internet and modern communications.

## What is a Network?

A network is simply two or more computers connected together to share resources (like files, printers, or internet access).

![Basic Network Topology](/images/network-topology.png)

### Key Components

1.  **End Devices**: These are the devices that people use.
    *   PCs, Laptops, Smartphones
    *   Servers, Printers
2.  **Intermediary Devices**: These connect end devices and move data.
    *   **Switches**: Connect devices within the same network (LAN).
    *   **Routers**: Connect different networks together (WAN).
3.  **Media**: The physical cables or wireless waves that carry the data.
    *   Copper (Ethernet)
    *   Fiber Optic
    *   Wireless (Radio Waves)

## Types of Networks

*   **LAN (Local Area Network)**: A network in a small geographic area, like a home or office.
*   **WAN (Wide Area Network)**: A network that covers a large geographic area, like the Internet.
*   **MAN (Metropolitan Area Network)**: A network that covers a city.

## How Data Travels

Imagine you want to send an email. Your computer breaks the email into small chunks called **packets**. These packets travel from your computer to a switch, then to a router. The router looks at the destination address and sends the packet to the next router, and so on, until it reaches the destination.

> **Analogy**: Think of a router as a traffic cop directing cars (packets) to the correct highway (path) to reach their destination.

---

### Summary
*   Networks connect devices to share resources.
*   Switches are for local connections; Routers are for remote connections.
*   Data travels in packets.
`,
    "l-2": `
# The OSI Model vs TCP/IP

To understand how networks work, we use models. The two most important models are the **OSI Model** and the **TCP/IP Model**.

## The OSI Model (Open Systems Interconnection)

The OSI model breaks down networking into 7 distinct layers. This helps engineers troubleshoot problems and develop new technologies.

![OSI Model Layers](/images/osi-model.png)

### The 7 Layers (Top to Bottom)

1.  **Application (Layer 7)**: The layer the user interacts with (HTTP, FTP, SMTP).
2.  **Presentation (Layer 6)**: Translates data formats (Encryption, JPEG, ASCII).
3.  **Session (Layer 5)**: Manages sessions between devices.
4.  **Transport (Layer 4)**: Ensures reliable delivery (TCP, UDP).
    *   *PDU: Segment*
5.  **Network (Layer 3)**: Routing and logical addressing (IP Addresses).
    *   *PDU: Packet*
6.  **Data Link (Layer 2)**: Physical addressing (MAC Addresses) and switching.
    *   *PDU: Frame*
7.  **Physical (Layer 1)**: Cables, voltage, bits.
    *   *PDU: Bit*

> **Mnemonic**: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way
> (Physical, Data Link, Network, Transport, Session, Presentation, Application)

## The TCP/IP Model

The TCP/IP model is the practical model used by the internet today. It condenses the OSI model into 4 layers:

1.  **Application**: Combines OSI Layers 5, 6, and 7.
2.  **Transport**: Matches OSI Layer 4.
3.  **Internet**: Matches OSI Layer 3.
4.  **Network Access**: Combines OSI Layers 1 and 2.

## Encapsulation

When data moves down the layers, headers are added. This is called **Encapsulation**.
*   Data -> Segment (Transport)
*   Segment -> Packet (Network)
*   Packet -> Frame (Data Link)
*   Frame -> Bits (Physical)

When receiving data, the process is reversed (**Decapsulation**).
`,
    "l-5": `
# Introduction to VLANs

**VLAN (Virtual Local Area Network)** allows you to logically separate a physical network into multiple virtual networks.

## Why use VLANs?

1.  **Security**: Sensitive data (like HR or Finance) can be kept separate from guest traffic.
2.  **Performance**: Reduces broadcast traffic by creating smaller broadcast domains.
3.  **Organization**: Group users by department rather than physical location.

## How it Works

By default, all ports on a switch are in **VLAN 1**. You can create new VLANs (e.g., VLAN 10 for Engineering, VLAN 20 for Sales) and assign ports to them.

Devices in VLAN 10 cannot communicate with devices in VLAN 20 without a **Router** (Layer 3 device). This is called **Inter-VLAN Routing**.

### Configuration Example

\`\`\`bash
Switch(config)# vlan 10
Switch(config-vlan)# name Engineering
Switch(config-vlan)# exit
Switch(config)# interface range fa0/1 - 10
Switch(config-if-range)# switchport mode access
Switch(config-if-range)# switchport access vlan 10
\`\`\`
`,
    "l-8": `
# Static Routing

**Routing** is the process of selecting a path for traffic in a network or between or across multiple networks.

## What is a Static Route?

A static route is a manually configured route. The network administrator explicitly tells the router: "To reach Network X, send traffic to Next-Hop Y".

### Pros & Cons

| Pros | Cons |
| :--- | :--- |
| Easy to configure for small networks | Hard to maintain in large networks |
| Secure (no routing protocol updates) | Does not automatically adapt to failures |
| Low CPU usage | Error-prone manual configuration |

### Configuration Syntax

\`\`\`bash
Router(config)# ip route [destination_network] [subnet_mask] [next_hop_ip_or_exit_interface]
\`\`\`

**Example:**
To reach the 192.168.2.0/24 network via the next hop 10.0.0.2:

\`\`\`bash
Router(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2
\`\`\`
`
};
