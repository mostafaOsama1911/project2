-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 23, 2025 at 08:29 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `project_front_back`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `u_id` int(11) NOT NULL,
  `u_first_name` varchar(255) NOT NULL,
  `u_middle_name` varchar(255) NOT NULL,
  `u_last_name` varchar(255) NOT NULL,
  `u_DOB` year(4) NOT NULL,
  `u_gender` enum('male','female') NOT NULL DEFAULT 'male',
  `u_email` varchar(255) NOT NULL,
  `u_password` varchar(255) NOT NULL,
  `u_confirm_email` tinyint(1) NOT NULL DEFAULT 0,
  `u_created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `u_updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`u_id`, `u_first_name`, `u_middle_name`, `u_last_name`, `u_DOB`, `u_gender`, `u_email`, `u_password`, `u_confirm_email`, `u_created_at`, `u_updated_at`) VALUES
(1, 'mostafa', 'osama', 'alkarh', '2006', 'male', 'mostafa@gmail.com', '192006', 0, '2025-12-23 19:10:37', '2025-12-23 19:10:37'),
(2, 'mostafa', 'osama', 'alkarh', '2006', 'male', 'mostaf@gmail.com', '192006', 0, '2025-12-23 19:23:45', '2025-12-23 19:23:45');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`u_id`),
  ADD UNIQUE KEY `u_email` (`u_email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `u_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
